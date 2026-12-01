"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/data/odin/site";
import { restaurant } from "@/data/odin/restaurant";
import { bookableExperiences } from "@/data/odin/experiences";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

export function PlanVisit() {
  const t = useTranslations();

  const facts = [
    {
      label: t("home.statDistanceLabel"),
      value: t("location.distanceBadge", { distance: siteConfig.locationDistanceFromPattaya }),
    },
    {
      label: t("restaurant.title"),
      value: t("restaurant.hoursLabel") + " · " + restaurant.operatingHours.open + "–" + restaurant.operatingHours.close,
    },
    {
      label: t("home.statExperiencesLabel"),
      value: t("home.statExperiences", { count: bookableExperiences().length }),
    },
  ];

  return (
    <section className="le-plan" aria-labelledby="le-plan-title">
      <div className="le-wrap le-plan-inner">
        <div className="le-plan-intro">
          <Reveal>
            <p className="le-note">{t("plan.kicker")}</p>
            <h2 id="le-plan-title" className="le-display le-plan-title">{t("location.heading")}</h2>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line}>
            <p className="le-body le-plan-copy">{t("location.body")}</p>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line * 2}>
            <div className="le-plan-actions">
              <Link href="/book" className="le-cta">
                {t("plan.cta")} <span aria-hidden="true">↗</span>
              </Link>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="le-link">
                {t("location.openInMaps")} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
        <dl className="le-plan-facts">
          {facts.map((fact, index) => (
            <Reveal
              className="le-plan-fact"
              key={fact.label}
              delayMs={index * MOTION.stagger.line}
            >
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
