import type { CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/data/odin/site";
import { restaurant } from "@/data/odin/restaurant";
import { bookableExperiences } from "@/data/odin/experiences";
import { MOTION } from "@/lib/motion";

const heroMotionStyle = {
  "--hero-step-desktop": `${MOTION.hero.step}ms`,
  "--hero-step-mobile": `${MOTION.hero.mobileStep}ms`,
  "--hero-image-settle": `${MOTION.hero.imageSettle}ms`,
} as CSSProperties;

const sequenceStyle = (sequence: number) => ({ "--seq": sequence }) as CSSProperties;

/** Arrival frame with CSS-only entrance choreography; content remains in SSR. */
export function Hero() {
  const t = useTranslations("home");
  const nav = useTranslations("nav");
  const rest = useTranslations("restaurant");

  return (
    <section className="le-hero" aria-labelledby="le-hero-title" style={heroMotionStyle}>
      <div className="le-hero-stage">
        <div className="le-hero-media" aria-hidden="true">
          <Image src="/images/hero/odin-hero-2.jpg" alt="" fill priority quality={82} sizes="100vw" className="le-hero-img" />
        </div>
        <div className="le-hero-scrim" aria-hidden="true" />
        <p className="le-hero-rail" aria-hidden="true">
          <span className="le-hero-rail-rule" />
          ON GROUND · KHAO MAI KAEO
        </p>
        <div className="le-hero-inner">
          <p className="le-hero-kicker hero-seq" style={sequenceStyle(1)}>{t("heroKicker")}</p>
          <h1 id="le-hero-title" className="le-display le-hero-title hero-seq" style={sequenceStyle(2)}>{t("heroTitle")}</h1>
          <p className="le-hero-sub hero-seq" style={sequenceStyle(3)}>{t("heroSubtitle")}</p>
          <div className="le-hero-actions hero-seq" style={sequenceStyle(4)}>
            <Link href="/book" className="hero-cta hero-cta-primary">{nav("bookNow")} <span aria-hidden="true">↗</span></Link>
            <Link href="/experiences" className="hero-cta hero-cta-secondary">{t("secondaryCta")}</Link>
          </div>
        </div>
      </div>
      <div className="hero-arrival">
        <div className="le-wrap hero-arrival-inner">
          <p className="hero-arrival-label">{t("arrivalLabel")}</p>
          <dl className="hero-arrival-facts">
            <div><dt>{t("statDistanceLabel")}</dt><dd>{t("statDistance", { distance: siteConfig.locationDistanceFromPattaya })}</dd></div>
            <div><dt>{rest("title")}</dt><dd>{rest("hoursLabel")} · {restaurant.operatingHours.open}–{restaurant.operatingHours.close}</dd></div>
            <div><dt>{t("statExperiencesLabel")}</dt><dd>{t("statExperiences", { count: bookableExperiences().length })}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
