"use client";
import {useRef, useState} from "react";
import {useTranslations} from "next-intl";
import {packages} from "@/data/odin/packages";
import {RequestPackageCard} from "./RequestPackageCard";
import {bookableExperiences} from "@/data/odin/experiences";
import type {BookingActivitySelection, BookingRequestDraft, ExperienceId, Locale} from "@/types/domain";
import {bookingRequestSchema, calculateRequestEstimate, calculateActivityStartingPrice, createSelection, createPackageSelection} from "@/lib/booking/request";
import {packageOfferPrice} from "@/lib/offer";
import {Reveal} from "@/components/motion/Reveal";
import {MOTION} from "@/lib/motion";
import {maxBookingDate, thailandToday} from "@/lib/booking/rules";
import {collectFieldErrors, type FieldErrorEntry} from "@/lib/validation/booking.schema";
import {buttonVariants} from "@/components/ui/Button";
import {RequestEstimate} from "./RequestEstimate";
import {RequestReceived} from "./RequestReceived";
import {RequestActivityCard} from "./RequestActivityCard";
import {JourneyProgress} from "./JourneyProgress";

export interface BookingFlowProps {locale: Locale; initialExperienceId: ExperienceId | null; contextPackageId: string | null}
export function BookingFlow({locale, initialExperienceId, contextPackageId}: BookingFlowProps) {
  const t = useTranslations("booking.v3"), all = useTranslations(), p = useTranslations("booking.pricing"), te = useTranslations("booking.errors"), packageText = useTranslations("booking.packages");
  const catalog = bookableExperiences();
  const [draft, setDraft] = useState<BookingRequestDraft>(() => ({schemaVersion: 3, visitDate: "", preferredStartTime: "", customer: {fullName: "", email: "", phone: ""}, locale,
    activities: catalog.filter(e => e.id === initialExperienceId).map(createSelection), packages: packages.filter(p=>p.id===contextPackageId).map(createPackageSelection), notes: ""}));
  const [review, setReview] = useState(false), [received, setReceived] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, FieldErrorEntry>>({}), [failure, setFailure] = useState("");
  const [company, setCompany] = useState(""), [busy, setBusy] = useState(false), [notice, setNotice] = useState("");
  const submitting = useRef(false), attempt = useRef<{body: string; key: string} | null>(null);
  const heading = useRef<HTMLHeadingElement>(null), errorBox = useRef<HTMLDivElement>(null);
  const estimate = calculateRequestEstimate(draft);
  const money = (amount: number | null) => amount === null ? p("pending") : new Intl.NumberFormat(locale, {style: "currency", currency: "THB", maximumFractionDigits: 0}).format(amount);
  const duration = (minutes?: number) => minutes === undefined ? p("pending") : p("minutes", {count: minutes});
  const date = (value: string) => new Intl.DateTimeFormat(locale, {day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Bangkok"}).format(new Date(`${value}T12:00:00+07:00`));
  const message = (path: string) => {const e = errors[path]; return e ? te.has(e.key) ? te(e.key, e.params as Record<string, string | number>) : te("invalidSubmission") : undefined;};
  function change(value: Partial<BookingRequestDraft>) {setDraft(old => ({...old, ...value})); setErrors({}); setFailure("");}
  function select(activityId: string, selection?: BookingActivitySelection) {
    const previous = draft.activities.find(a => a.activityId === activityId);
    change({activities: catalog.flatMap(e => {const chosen = e.id === activityId ? selection : draft.activities.find(a => a.activityId === e.id); return chosen ? [chosen] : [];})});
    if (!previous || !selection) setNotice(t(selection ? "added" : "removed", {name: all(`${catalog.find(e => e.id === activityId)!.translationNamespace}.title`)}));
  }
  function showErrors(value: Record<string, FieldErrorEntry>) {setErrors(value); setReview(false); requestAnimationFrame(() => errorBox.current?.focus());}
  function goReview() {
    const result = bookingRequestSchema.safeParse({...draft, locale, company});
    if (!result.success) {showErrors(collectFieldErrors(result.error.issues)); return;}
    const {company: ignored, ...clean} = result.data; void ignored;
    setDraft(clean); setReview(true); setErrors({}); setFailure(""); requestAnimationFrame(() => heading.current?.focus());
  }
  function edit() {setReview(false); setFailure(""); requestAnimationFrame(() => heading.current?.focus());}
  async function submit() {
    if (submitting.current) return;
    const result = bookingRequestSchema.safeParse({...draft, locale, company});
    if (!result.success) {showErrors(collectFieldErrors(result.error.issues)); return;}
    const body = JSON.stringify(result.data);
    if (attempt.current?.body !== body) attempt.current = {body, key: crypto.randomUUID()};
    submitting.current = true; setBusy(true); setFailure("");
    try {
      const res = await fetch("/api/booking", {method: "POST", headers: {"Content-Type": "application/json", "Idempotency-Key": attempt.current!.key}, body});
      const response = await res.json();
      if (res.status === 201 && response.status === "received" && typeof response.id === "string") setReceived(typeof response.reference === "string" ? response.reference : response.id);
      else if (res.status === 400 && response.fieldErrors) showErrors(response.fieldErrors);
      else setFailure(te("networkFailed"));
    } catch {setFailure(te("networkFailed"));}
    finally {submitting.current = false; setBusy(false);}
  }
  function errorTarget(path: string) {
    if (path.startsWith("packages")) return "request-choices";
    if (path.startsWith("activities.")) return `activity-${draft.activities[Number(path.split(".")[1])]?.activityId ?? "choices"}`;
    return path === "activities" ? "request-choices" : `request-${path.replace("customer.", "")}`;
  }
  function errorLabel(path: string) {
    if (!path.startsWith("activities.")) return "";
    const activity = catalog.find(e => e.id === draft.activities[Number(path.split(".")[1])]?.activityId);
    return activity ? `${all(`${activity.translationNamespace}.title`)}: ` : "";
  }
  const input = (field: "visitDate" | "preferredStartTime" | "fullName" | "email" | "phone", label: string, type: string, autocomplete?: string) => {
    const contact = field !== "visitDate" && field !== "preferredStartTime", path = contact ? `customer.${field}` : field;
    const value = contact ? draft.customer[field as keyof BookingRequestDraft["customer"]] : draft[field as "visitDate" | "preferredStartTime"];
    return <div className="request-field"><label htmlFor={`request-${field}`}>{label}</label><input id={`request-${field}`} name={field} className="request-input" type={type} required value={value} autoComplete={autocomplete}
      maxLength={field === "fullName" ? 120 : field === "email" ? 254 : field === "phone" ? 30 : undefined}
      min={field === "visitDate" ? thailandToday() : undefined} max={field === "visitDate" ? maxBookingDate() : undefined}
      aria-invalid={!!message(path)} aria-describedby={message(path) ? `request-${field}-error` : field === "preferredStartTime" ? "request-time-help" : undefined}
      onChange={e => contact ? change({customer: {...draft.customer, [field]: e.target.value}}) : change({[field]: e.target.value})}/>
      {message(path) && <p className="request-field-error" id={`request-${field}-error`}>{message(path)}</p>}
    </div>;
  };
  if (received) return <RequestReceived bookingId={received}/>;
  return <div className="booking-surface request-flow">
    <Reveal><div className="request-heading"><p className="eyebrow text-brand-primary">ON GROUND · KHAO MAI KAEO</p>
      <h1 ref={heading} tabIndex={-1}>{t(review ? "reviewTitle" : "title")}</h1><p>{t(review ? "reviewIntro" : "intro")}</p>
    </div></Reveal>
    <Reveal delayMs={MOTION.stagger.line}><JourneyProgress ariaLabel={all("booking.v2.progress")} currentStep={review ? 1 : 0} labels={[t("choicesTitle"), t("reviewTitle")]} /></Reveal>
    {Object.keys(errors).length > 0 && <div ref={errorBox} tabIndex={-1} role="alert" className="request-errors"><p>{t("fixErrors")}</p><ul>{Object.keys(errors).map(path => <li key={path}><a href={`#${errorTarget(path)}`}>{errorLabel(path)}{message(path)}</a></li>)}</ul></div>}
    <p role="status" aria-live="polite" className="sr-only">{notice}</p>
    {!review ? <form noValidate onSubmit={e => {e.preventDefault(); goReview();}}>
      <fieldset disabled={busy} className="request-form-fields">
        <section className="request-section" id="request-choices" tabIndex={-1} aria-labelledby="request-choices-title"><div className="request-section-heading"><span aria-hidden="true">01</span><h2 id="request-choices-title">{t("choicesTitle")}</h2></div>
          <p className="request-help">{t("choicesHelp")}</p>
          {message("activities") && <p className="request-field-error">{message("activities")}</p>}
          <div className="request-card-grid">{catalog.map((activity,index) => {
            const selection = draft.activities.find(a => a.activityId === activity.id);
            const selectedEstimate = estimate.items.find(item => item.itemId === activity.id);
            const starting = selection ? null : calculateActivityStartingPrice(activity);
            const price = selection ? money(selectedEstimate?.amount ?? null) : starting ? p("from", {amount: money(starting.amount)}) : p("pending");
            const unit = activity.booking?.model === "group" ? p("unit.booking") : activity.price.unit === "child" ? p("unit.child") : activity.booking?.model === "capacity_unit" ? p("unit.vehicle") : p("unit.person");
            const selectedTier = selection ? activity.durationOptions?.find(tier => tier.durationMinutes === selection.durationMinutes) : undefined;
            const priceDetail = selection
              ? selectedTier ? `${p("minutes", {count: selectedTier.durationMinutes})} · ${selectedTier.quantityBasis === "booking" ? p("unit.booking") : unit}` : undefined
              : starting ? `${p("minutes", {count: starting.durationMinutes})} · ${unit}` : undefined;
            const sharedPrice = !selection && starting?.sharedAmount !== undefined
              ? `${packageText("shared")}: ${p("from", {amount: money(starting.sharedAmount)})} · ${p("minutes", {count: starting.sharedDurationMinutes!})} · ${p("unit.vehicle")}`
              : undefined;
            return <Reveal key={activity.id} className="request-card-reveal" delayMs={Math.min(index, 5) * MOTION.stagger.item}>
              <RequestActivityCard activity={activity} selection={selection} onChange={value => select(activity.id, value)}
                error={field => message(`activities.${draft.activities.findIndex(a => a.activityId === activity.id)}.${field}`)}
                price={price} priceLabel={selection ? p("subtotal") : p("price")} priceDetail={priceDetail} secondaryPrice={sharedPrice}/>
            </Reveal>;
          })}</div>
          <Reveal><h3 className="request-package-heading">{all("packages.heading")}</h3></Reveal>
          <div className="request-card-grid">{packages.map((pack,index)=>{
            const selection=draft.packages?.find(item=>item.packageId===pack.id);
            const packageLine=estimate.packages?.find(item=>item.packageId===pack.id);
            const discount=estimate.packageDiscounts?.find(item=>item.id===`package-discount:${pack.id}`);
            const fixedOffer=packageOfferPrice(pack);
            const selectedPrice=packageLine?.amount===null || packageLine?.amount===undefined
              ? null
              : packageLine.amount-(discount?.discountAmount??0);
            const price=selection?money(selectedPrice??null):fixedOffer?money(fixedOffer.amount):p("pending");
            const mealCount=packageLine?.restaurantMeals;
            const restaurantNote=selection&&mealCount
              ? p("restaurantLine",{count:mealCount,amount:money(300),total:money(packageLine?.restaurantAmount??null)})
              : p("fixedPackageNote");
            return <Reveal key={pack.id} className="request-card-reveal" delayMs={Math.min(index,5)*MOTION.stagger.item}>
              <RequestPackageCard pack={pack} selection={selection} price={price} priceLabel={p("fixedPrice")} priceNote={restaurantNote}
                onChange={value=>change({packages:packages.flatMap(item=>{const chosen=item.id===pack.id?value:draft.packages?.find(s=>s.packageId===item.id);return chosen?[chosen]:[];})})}/>
            </Reveal>;
          })}</div>
          {(draft.activities.length > 0 || !!draft.packages?.length) && <RequestEstimate amount={estimate.amount} snapshot={estimate.promotions} packageDiscounts={estimate.packageDiscounts} locale={locale} money={money}/>}
        </section>
        <Reveal delayMs={MOTION.stagger.line}><section className="request-section" aria-labelledby="request-visit-title"><div className="request-section-heading"><span aria-hidden="true">02</span><h2 id="request-visit-title">{t("visitTitle")}</h2></div>
          <div className="request-visit-fields">{input("visitDate", t("date"), "date")}{input("preferredStartTime", t("time"), "time")}</div>
          <p className="request-help" id="request-time-help">{t("timeHelp")}</p>
        </section></Reveal>
        <Reveal delayMs={MOTION.stagger.line*2}><section className="request-section" aria-labelledby="request-contact-title">
          <div className="request-section-heading"><span aria-hidden="true">03</span><h2 id="request-contact-title">{t("contactTitle")}</h2></div>
          <div className="request-contact-fields">{input("fullName", t("fullName"), "text", "name")}{input("email", t("email"), "email", "email")}{input("phone", t("phone"), "tel", "tel")}</div>
        </section></Reveal>
        <Reveal delayMs={MOTION.stagger.line*3}><section className="request-section request-notes"><label htmlFor="request-notes">{t("notes")}</label><span>{t("optional")}</span>
          <textarea className="request-input" id="request-notes" name="notes" rows={4} maxLength={500} value={draft.notes ?? ""} aria-invalid={!!message("notes")} onChange={e => change({notes: e.target.value})}/>
          {message("notes") && <p className="request-field-error">{message("notes")}</p>}
        </section></Reveal>
        <div className="sr-only" aria-hidden="true"><label htmlFor="request-company">Company</label><input id="request-company" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={e => setCompany(e.target.value)}/></div>
        <div className="request-actions"><p>{(draft.activities.length + (draft.packages?.length??0)) ? t("selectionCount", {count: draft.activities.length + (draft.packages?.length??0)}) : t("noneSelected")}</p><button type="submit" className={buttonVariants({variant: "primary", size: "lg"})}>{t("review")} <span aria-hidden="true">→</span></button></div>
        <p className="request-disclaimer">{t("requestNotice")}</p>
      </fieldset>
    </form> : <div className="request-review">
      <Reveal><section className="request-section"><h2>{t("visitTitle")}</h2><dl className="request-review-details"><div><dt>{t("date")}</dt><dd>{date(draft.visitDate)}</dd></div><div><dt>{t("time")}</dt><dd>{draft.preferredStartTime}</dd></div></dl><p className="request-help">{t("timeHelp")}</p></section></Reveal>
      <Reveal delayMs={MOTION.stagger.line}><section className="request-section"><h2>{t("contactTitle")}</h2><dl className="request-review-details"><div><dt>{t("fullName")}</dt><dd>{draft.customer.fullName}</dd></div><div><dt>{t("email")}</dt><dd>{draft.customer.email}</dd></div><div><dt>{t("phone")}</dt><dd>{draft.customer.phone}</dd></div></dl></section></Reveal>
      {draft.activities.length > 0 && <section className="request-section"><h2>{t("experiencesTitle")}</h2>{draft.activities.map((selection, index) => {
        const activity = catalog.find(e => e.id === selection.activityId)!;
        return <article className="request-review-activity" key={activity.id}><span className="request-review-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{all(`${activity.translationNamespace}.title`)}</h3>
          <p>{t("guestSummary", {count: selection.guestCount})} · {duration(selection.durationMinutes)}</p>
          {activity.booking?.model === "capacity_unit" && <p>{all(activity.booking.unitTranslationKey)}: {selection.unitCount} · {t("capacityHelp", {max: activity.booking.maxGuestsPerUnit})}</p>}
          {activity.restrictions.maxWeightKg !== undefined && <p className="request-review-restriction">{t("maxWeight")}: {activity.restrictions.maxWeightKg} {t("kg")}</p>}
          <p className="request-line-price"><span>{p("subtotal")}</span><strong>{money(estimate.items[index]?.amount ?? null)}</strong></p>
        </div></article>;
      })}</section>}
      {estimate.packages?.map(pack=><section className="request-section request-review-package" key={pack.packageId}><h2>{all(`${pack.translationNamespace}.title`)}</h2>
        {pack.components.map(component=><div className="request-review-activity" key={component.activityId}><div><h3>{all(`${catalog.find(e=>e.id===component.activityId)!.translationNamespace}.title`)}</h3><p>{t("guestSummary",{count:component.guestCount})} · {duration(component.durationMinutes)}</p>{component.unitCount!==undefined && <p>{all("booking.units.atv")}: {component.unitCount}</p>}</div></div>)}
        <p className="request-line-price"><span>{p("fixedPrice")}</span><strong>{money(pack.amount===null?null:pack.amount-(estimate.packageDiscounts?.find(item=>item.id===`package-discount:${pack.packageId}`)?.discountAmount??0))}</strong></p>
        {pack.restaurantMeals ? <p className="request-help">{p("restaurantLine",{count:pack.restaurantMeals,amount:money(300),total:money(pack.restaurantAmount??null)})}</p> : null}
      </section>)}
      {draft.notes && <Reveal delayMs={MOTION.stagger.line*2}><section className="request-section"><h2>{t("notesTitle")}</h2><p className="request-review-notes">{draft.notes}</p></section></Reveal>}
      <RequestEstimate amount={estimate.amount} snapshot={estimate.promotions} packageDiscounts={estimate.packageDiscounts} locale={locale} money={money} review/>
      {failure && <p role="alert" className="request-errors">{failure}</p>}
      <div className="request-actions"><button type="button" disabled={busy} className="request-edit" onClick={edit}>← {t("edit")}</button><button type="button" disabled={busy} aria-busy={busy} onClick={submit} className={buttonVariants({variant: "primary", size: "lg"})}>{busy ? t("sending") : t("send")} <span aria-hidden="true">→</span></button></div>
      <p className="request-disclaimer">{t("requestNotice")}</p>
    </div>}
  </div>;
}
