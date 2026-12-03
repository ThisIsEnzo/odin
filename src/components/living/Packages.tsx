"use client";

import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { packages } from "@/data/odin/packages";
import { packageOfferPrice } from "@/lib/offer";
import { calculatePackageStartingPrice } from "@/lib/booking/request";
import type { Package } from "@/types/domain";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";
import { SectionIntro } from "@/components/living/SectionIntro";

const camel = (id: string) => id.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

export function Packages() {
  const t = useTranslations("packages");
  if (!packages.length) return null;

  return (
    <section id="packages" className="le-pack" aria-labelledby="le-pack-title">
      <div className="le-wrap">
        <SectionIntro
          note="03"
          titleId="le-pack-title"
          title={t("heading")}
          titleClassName="le-pack-title"
          body={t("intro")}
          bodyClassName="le-body le-pack-intro"
        />
        <ol className="le-ledger">
          {packages.map((pack, index) => <PackageRow key={pack.id} pack={pack} index={index} />)}
        </ol>
      </div>
    </section>
  );
}

function PackageRow({ pack, index }: { pack: Package; index: number }) {
  const t = useTranslations(pack.translationNamespace);
  const tx = useTranslations("experiences");
  const packagesT = useTranslations("packages");
  const format = useFormatter();
  const price = packageOfferPrice(pack);
  const startingPrice = calculatePackageStartingPrice(pack);
  const pricing = useTranslations("booking.pricing");

  return (
    <li className="le-row">
      <Reveal className="le-row-motion" delayMs={index * MOTION.stagger.item}>
        <div className="le-row-grid">
          <i aria-hidden="true">0{index + 1}</i>
          <div className="le-row-main">
            <h3>{t("title")}</h3>
            <p>{t("description")}</p>
            <div className="le-chips">
              {pack.includedExperienceIds.map((id) => {
                const component = pack.components?.find((item) => item.activityId === id);
                return (
                  <span className="le-chip" key={id}>
                    {tx(`${camel(id)}.title`)}
                    {component && component.guestCount > 1 ? ` × ${component.guestCount}` : ""}
                  </span>
                );
              })}
              {pack.includesRestaurant ? <span className="le-chip">{packagesT("includesRestaurant")}</span> : null}
            </div>
          </div>
          <div className="le-aside">
            {price?.originalAmount !== undefined ? (
              <span className="le-package-original-price">
                {format.number(price.originalAmount, { style: "currency", currency: price.currency, maximumFractionDigits: 2 })}
              </span>
            ) : null}
            {price ? (
              <span className="le-amount">
                {format.number(price.amount, { style: "currency", currency: price.currency, maximumFractionDigits: 2 })}
              </span>
            ) : startingPrice !== null ? (
              <>
                <span className="le-amount">{pricing("from", {amount: format.number(startingPrice, {style:"currency",currency:"THB",maximumFractionDigits:0})})}</span>
                <span className="le-unit">{pricing("packageStartingNote")}</span>
              </>
            ) : (
              <>
                <span className="le-pending">{packagesT("pricePending")}</span>
                <span className="le-unit">{packagesT("mockNote")}</span>
              </>
            )}
            {pack.discountPercent ? (
              <span className="le-discount-badge">−{pack.discountPercent}%</span>
            ) : null}
            <Link href={`/book?package=${encodeURIComponent(pack.id)}`} className="le-cta le-row-cta">
              {packagesT("cta")} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </li>
  );
}
