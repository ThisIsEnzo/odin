import type {Package} from "@/types/domain";
/** Package totals are calculated from approved component tiers and Restaurant meals.
 * Package-specific durations remain unconfigured; the public form asks guests to choose.
 * Package discounts remain EXCLUSIVE with the existing promotion planner.
 */
export const packages: Package[] = [
  {id:"all-inclusive",slug:"all-inclusive",translationNamespace:"packages.allInclusive",
   includedExperienceIds:["horse-riding","atv","sauna"],includesRestaurant:true,
   components:[{activityId:"horse-riding",guestCount:1},{activityId:"atv",guestCount:1,unitCount:1},{activityId:"sauna",guestCount:1}],
   pricingMode:"sum_components",discountPercent:10,estimateBasis:"package",
   price:{amount:0,currency:"THB",unit:"activity"},mock:{isMock:true,note:"No fixed amount is used; total is calculated from approved component pricing and configured discount"}},
  {id:"adventure-day",slug:"adventure-day",translationNamespace:"packages.adventureDay",
   includedExperienceIds:["atv","horse-riding"],includesRestaurant:false,
   components:[{activityId:"atv",guestCount:1,unitCount:1},{activityId:"horse-riding",guestCount:1}],
   pricingMode:"sum_components",discountPercent:10,estimateBasis:"package",
   price:{amount:0,currency:"THB",unit:"activity"},mock:{isMock:true,note:"No fixed amount is used; total is calculated from approved component pricing and configured discount"}},
  {id:"couple-escape",slug:"couple-escape",translationNamespace:"packages.coupleEscape",
   includedExperienceIds:["horse-riding","sauna"],includesRestaurant:true,
   components:[{activityId:"horse-riding",guestCount:2},{activityId:"sauna",guestCount:2}],
   pricingMode:"sum_components",discountPercent:15,estimateBasis:"package",
   price:{amount:0,currency:"THB",unit:"couple"},mock:{isMock:true,note:"No fixed amount is used; total is calculated from approved component pricing and configured discount"}},
];
