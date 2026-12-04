"use client";
import {useTranslations} from "next-intl";
import {experiences} from "@/data/odin/experiences";
import {createPackageSelection} from "@/lib/booking/request";
import type {Package,BookingPackageSelection} from "@/types/domain";

export function RequestPackageCard({pack,selection,onChange,price,priceLabel,priceNote}:{pack:Package;selection?:BookingPackageSelection;onChange:(value?:BookingPackageSelection)=>void;price:string;priceLabel?:string;priceNote?:string}) {
 const all=useTranslations(),t=useTranslations("booking.v3"),p=useTranslations("booking.pricing");
 const name=all(`${pack.translationNamespace}.title`);
 return <article data-package={pack.id} className={`request-package ${selection?"is-included":""}`}>
  <div className="request-card-body">
   <h3>{name}</h3>
   <p className="request-description">{all(`${pack.translationNamespace}.description`)}</p>
   {selection && <p className="request-package-included">✓ {t("included")}</p>}
   <div className="request-package-badges">
    {pack.includesRestaurant && <span className="le-chip">{all("packages.includesRestaurant")}</span>}
    {pack.discountPercent ? <span className="le-discount-badge">−{pack.discountPercent}%</span> : null}
   </div>
   <ul className="request-package-components">
    {(pack.components ?? []).map(component=>{
     const activity=experiences.find(e=>e.id===component.activityId);
     if(!activity)return null;
     return <li className="request-package-component" key={component.activityId}>
      <div className="request-package-component-main">
       <strong>{all(`${activity.translationNamespace}.title`)}</strong>
       <p>{t("guestSummary",{count:component.guestCount})}{component.unitCount!==undefined?` · ${all("booking.units.atv")}: ${component.unitCount}`:""}</p>
      </div>
      <span className="request-package-component-duration">
       {component.durationMinutes!==undefined?p("minutes",{count:component.durationMinutes}):p("pending")}
      </span>
     </li>;
    })}
   </ul>
   {priceNote && <p className="request-package-note">{priceNote}</p>}
   <div className="request-card-bottom">
    <div className="request-card-price"><span>{priceLabel ?? p("price")}</span><p>{price}</p></div>
    <button type="button" className={selection?"request-remove":"request-add"} aria-label={`${selection?t("remove"):all("packages.cta")}: ${name}`} onClick={()=>onChange(selection?undefined:createPackageSelection(pack))}>{selection?t("remove"):all("packages.cta")}</button>
   </div>
  </div>
 </article>;
}
