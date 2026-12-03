import {describe,it,expect} from 'vitest';
import {experiences} from '@/data/odin/experiences';
import {packages} from '@/data/odin/packages';
import {calculateRequestEstimate,createPackageSelection,createBookingRequestSchema} from '@/lib/booking/request';
import {InMemoryBookingRepository} from '@/lib/booking/repository';
import {buildBookingNotificationPayload} from '@/lib/booking/notify';
import {calculatePackageStartingPrice,calculateActivityStartingPrice} from '@/lib/booking/request';
import {restaurant} from '@/data/odin/restaurant';
import {offer} from '../fixtures/promotions';
import type {BookingRequestDraft} from '@/types/domain';
const now=new Date('2026-10-12T08:00:00Z');
const draft=():BookingRequestDraft=>({schemaVersion:3,visitDate:'2026-10-20',preferredStartTime:'10:00',customer:{fullName:'TEST',email:'test@example.com',phone:'+66000000000'},activities:[],locale:'en'});
const price=(activityId:string,durationMinutes:number,guestCount=1,unitCount?:number)=>calculateRequestEstimate({activities:[{activityId,durationMinutes,guestCount,...(unitCount===undefined?{}:{unitCount})}]},undefined,now).amount;
describe('confirmed canonical pricing',()=>{
 it.each([[30,800],[60,1500],[90,2200]])('Horse %i minutes = %i THB per rider',(duration,total)=>expect(price('horse-riding',duration)).toBe(total));
 it('two Horse riders at 90 minutes = 4400',()=>expect(price('horse-riding',90,2)).toBe(4400));
 it.each([[60,600],[90,800],[120,1000]])('Pony %i minutes = %i THB per rider',(duration,total)=>expect(price('pony-riding',duration)).toBe(total));
 it.each([[30,1,1,600],[30,2,1,900],[60,1,1,1000],[60,2,1,1500],[30,5,3,2400],[30,5,4,2700],[30,5,5,3000],[60,5,3,4000]])('ATV %i min %i guests / %i units = %i',(duration,guests,units,total)=>expect(price('atv',duration,guests,units)).toBe(total));
 it.each([[5,2],[3,4]])('rejects %i guests / %i ATVs',(guestCount,unitCount)=>{const d={...draft(),activities:[{activityId:'atv',guestCount,unitCount,durationMinutes:30}]};expect(createBookingRequestSchema(experiences,()=>now).safeParse(d).success).toBe(false);expect(price('atv',30,guestCount,unitCount)).toBeNull();});
 it.each([90])('ATV unknown %i-minute duration stays pending and invalid',duration=>{expect(price('atv',duration)).toBeNull();expect(createBookingRequestSchema(experiences,()=>now).safeParse({...draft(),activities:[{activityId:'atv',guestCount:1,unitCount:1,durationMinutes:duration}]}).success).toBe(false);});
 it('charges approved Sauna price once per booking',()=>{const sauna=experiences.find(e=>e.id==='sauna')!;expect(sauna.durationOptions?.map(t=>[t.durationMinutes,t.price.amount,t.quantityBasis])).toEqual([[60,500,'booking'],[120,900,'booking']]);for(const guests of [1,2,5])expect(price('sauna',60,guests)).toBe(500);});
});
describe('real package selection and immutable server snapshot',()=>{
 it.each(packages.map(p=>[p.id,p] as const))('%s selects and persists its canonical composition',async(id,pack)=>{const d={...draft(),packages:[createPackageSelection(pack)]};const clean=createBookingRequestSchema(experiences,()=>now).parse(d);expect(clean.packages?.[0]?.packageId).toBe(id);const repo=new InMemoryBookingRepository();const saved=await repo.create(clean);expect(await repo.getById(saved.id)).toEqual(saved);expect(saved.estimate.packages?.[0]?.components.map(c=>c.activityId)).toEqual(pack.includedExperienceIds);expect(saved.estimate.amount).toBeNull();expect(saved.estimate.packages?.[0]?.components.every(c=>c.durationMinutes===undefined)).toBe(true);const staffText=buildBookingNotificationPayload(saved).text;expect(staffText).toContain("Package ID: "+id);if(pack.includesRestaurant)expect(staffText).toContain("Restaurant included");else expect(staffText).not.toContain("Restaurant included");});
 it('exact package compositions, restaurant inclusions, participant counts and discount config',()=>{expect(packages.map(p=>p.includedExperienceIds)).toEqual([['horse-riding','atv','sauna'],['atv','horse-riding'],['horse-riding','sauna']]);expect(packages.map(p=>p.includesRestaurant)).toEqual([true,false,true]);expect(packages.map(p=>p.discountPercent)).toEqual([10,10,15]);expect(createPackageSelection(packages[2]!).components[0]?.guestCount).toBe(2);expect(createPackageSelection(packages[2]!).components[1]?.guestCount).toBe(2);});
 it('rejects missing/duplicated/forged package components and quantities',()=>{const pack=packages[2]!,s=createPackageSelection(pack),schema=createBookingRequestSchema(experiences,()=>now);for(const selection of [{...s,packageId:'family-day'},{...s,components:[]},{...s,components:s.components.map(c=>({...c,guestCount:9}))},{...s,components:[...s.components,{activityId:'restaurant',guestCount:1}]}])expect(schema.safeParse({...draft(),packages:[selection]}).success).toBe(false);expect(schema.safeParse({...draft(),packages:[s,s]}).success).toBe(false);});
 it('server strips submitted prices, discount and promotion IDs',()=>{const p=createPackageSelection(packages[2]!);const parsed=createBookingRequestSchema(experiences,()=>now).parse({...draft(),packages:[{...p,price:1,discountPercent:99,components:p.components.map(c=>({...c,price:1}))}],estimatedTotal:1,promotionIds:['fake']});expect(parsed.packages?.[0]).not.toHaveProperty('price');expect(parsed.packages?.[0]).not.toHaveProperty('discountPercent');expect(parsed).not.toHaveProperty('estimatedTotal');});
 it('supports explicitly configured component sums without changing production fixed model',()=>{const catalog=structuredClone(packages),pack=catalog[1]!;pack.pricingMode='sum_components';pack.components!.forEach(c=>c.durationMinutes=c.activityId==='atv'?30:90);const e=calculateRequestEstimate({...draft(),packages:[createPackageSelection(pack)]},undefined,now, {version:'test',promotions:[]},catalog);expect(e.amount).toBe(2520);expect(e.packages?.[0]?.pricingMode).toBe('sum_components');});
 it.each([undefined,null,0])('does not show a fake package discount for %s',discountPercent=>{const catalog=structuredClone(packages);Object.assign(catalog[1]!,{pricingMode:'fixed',mock:{isMock:false},price:{amount:2000,currency:'THB',unit:'activity'},discountPercent});const e=calculateRequestEstimate({...draft(),packages:[createPackageSelection(catalog[1]!)]},undefined,now,{version:'test',promotions:[]},catalog);expect(e.amount).toBe(2000);expect(e.packageDiscounts).toEqual([]);});
 it('applies, freezes and notifies a configured package discount; server replay survives config changes',async()=>{const pack=packages[1]!,original=structuredClone(pack);try{Object.assign(pack,{pricingMode:'fixed',mock:{isMock:false},price:{amount:2000,currency:'THB',unit:'activity'},discountPercent:10});const d={...draft(),packages:[createPackageSelection(pack)]},repo=new InMemoryBookingRepository(),key=crypto.randomUUID();const saved=await repo.create(d,{idempotencyKey:key});expect(saved.estimate.amount).toBe(1800);expect(saved.estimate.promotions?.subtotalAmount).toBe(2000);expect(saved.estimate.packageDiscounts?.[0]).toMatchObject({status:'APPLIED',discountMinor:20000,benefit:{type:'percentage',basisPoints:1000}});const text=buildBookingNotificationPayload(saved).text;expect(text).toContain('Package discount: 10%');expect(text).toContain('Package deduction: −200 THB');expect(text).toContain('Estimated total: 1800 THB');pack.discountPercent=99;expect(await repo.create(d,{idempotencyKey:key})).toEqual(saved);}finally{Object.assign(pack,original);}});
 it('pending package discount never fabricates subtotal or total',()=>{const catalog=structuredClone(packages);catalog[0]!.discountPercent=10;const e=calculateRequestEstimate({...draft(),packages:[createPackageSelection(catalog[0]!)]},undefined,now,{version:'test',promotions:[]},catalog);expect(e.amount).toBeNull();expect(e.packageDiscounts?.[0]).toMatchObject({status:'ELIGIBLE',discountAmount:null});expect(e.promotions?.subtotalAmount).toBeNull();});
 it('does not accidentally stack package discount with a general offer; explicit stacking is sequential',()=>{const catalog=structuredClone(packages),pack=catalog[1]!;Object.assign(pack,{pricingMode:'fixed',mock:{isMock:false},price:{amount:2000,currency:'THB',unit:'activity'},discountPercent:10});const d={...draft(),packages:[createPackageSelection(pack)]},config={version:'test',promotions:[offer('general',{benefit:{type:'percentage',basisPoints:500}})]};expect(calculateRequestEstimate(d,undefined,now,config,catalog).amount).toBe(1800);pack.discountStacking='STACKABLE';const e=calculateRequestEstimate(d,undefined,now,config,catalog);expect(e.amount).toBe(1710);expect(e.packageDiscounts?.[0]?.discountAmount).toBe(200);expect(e.promotions?.appliedPromotions[0]?.discountAmount).toBe(90);});
 it('BEST_ONLY grouping and EXCLUSIVE general rules still choose the best compatible plan',()=>{const catalog=structuredClone(packages),pack=catalog[1]!;Object.assign(pack,{pricingMode:'fixed',mock:{isMock:false},price:{amount:2000,currency:'THB',unit:'activity'},discountPercent:10,discountStacking:'BEST_ONLY',discountStackingGroup:'package-deals'});const d={...draft(),packages:[createPackageSelection(pack)]};const general=offer('best-general',{stacking:'BEST_ONLY',stackingGroup:'package-deals',benefit:{type:'percentage',basisPoints:1500}});const e=calculateRequestEstimate(d,undefined,now,{version:'test',promotions:[general]},catalog);expect(e.amount).toBe(1700);expect(e.packageDiscounts).toEqual([]);expect(e.promotions?.appliedPromotions[0]?.id).toBe('best-general');});
});

describe('owner-approved current pricing',()=>{
 it('uses the supplied Horse, ATV and Sauna rates',()=>{
  expect(price('horse-riding',30)).toBe(800);expect(price('horse-riding',60)).toBe(1500);expect(price('horse-riding',90)).toBe(2200);
  expect(price('atv',30,1,1)).toBe(600);expect(price('atv',60,1,1)).toBe(1000);expect(price('atv',120,1,1)).toBe(1800);expect(price('atv',120,2,1)).toBeNull();
  expect(price('atv',30,2,1)).toBe(900);expect(price('atv',60,2,1)).toBe(1500);
  expect(price('sauna',60,1)).toBe(500);expect(price('sauna',60,5)).toBe(500);expect(price('sauna',120,2)).toBe(900);
 });
 it('uses approved weight limits and Restaurant meal price',()=>{
  expect(experiences.find(e=>e.id==='horse-riding')?.restrictions.maxWeightKg).toBe(90);
  expect(experiences.find(e=>e.id==='atv')?.restrictions.maxWeightKg).toBe(120);
  expect(restaurant.mealPrice).toEqual({amount:300,currency:'THB',unit:'person'});
 });
 it('shows accurate package starting prices before durations are selected',()=>{
  expect(packages.map(pack=>calculatePackageStartingPrice(pack))).toEqual([1980,1260,2295]);
  expect(calculateActivityStartingPrice(experiences.find(e=>e.id==='horse-riding')!)).toMatchObject({amount:800,durationMinutes:30});
  expect(calculateActivityStartingPrice(experiences.find(e=>e.id==='atv')!)).toMatchObject({amount:600,durationMinutes:30,sharedAmount:900});
  expect(calculateActivityStartingPrice(experiences.find(e=>e.id==='sauna')!)).toMatchObject({amount:500,durationMinutes:60});
 });
 it('includes Restaurant meals in package estimate and applies package discount once',()=>{
  const all=structuredClone(packages[0]!);all.components!.forEach(c=>c.durationMinutes=c.activityId==='horse-riding'?30:c.activityId==='atv'?30:60);
  const e=calculateRequestEstimate({...draft(),packages:[createPackageSelection(all)]},undefined,now,{version:'test',promotions:[]},[all]);
  expect(e.packages?.[0]).toMatchObject({restaurantMeals:1,restaurantAmount:300,amount:2200});
  expect(e.amount).toBe(1980);expect(e.packageDiscounts?.[0]?.discountAmount).toBe(220);
 });
});
