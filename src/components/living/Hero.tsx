import type { CSSProperties } from "react";
import { Clock, MapPin, Compass } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/data/odin/site";
import { restaurant } from "@/data/odin/restaurant";
import { bookableExperiences } from "@/data/odin/experiences";
import { MOTION } from "@/lib/motion";
import { HeroFrames } from "./HeroFrames";

const heroMotionStyle = {
  "--hero-step-desktop": `${MOTION.hero.step}ms`,
  "--hero-step-mobile": `${MOTION.hero.mobileStep}ms`,
  "--hero-image-settle": `${MOTION.hero.imageSettle}ms`,
} as CSSProperties;

const sequenceStyle = (sequence: number) =>
  ({ "--seq": sequence }) as CSSProperties;

/** Full-bleed editorial Hero with server-rendered copy and a small client carousel. */
export function Hero() {
  const t = useTranslations("home");
  const nav = useTranslations("nav");
  const rest = useTranslations("restaurant");
  const experienceCount = bookableExperiences().length;

  const facts = [
    {
      Icon: Compass,
      value: t("statExperiences", { count: experienceCount }),
      label: t("statExperiencesLabel"),
    },
    {
      Icon: MapPin,
      value: t("statDistance", { distance: siteConfig.locationDistanceFromPattaya }),
      label: t("statDistanceLabel"),
    },
    {
      Icon: Clock,
      value: `${restaurant.operatingHours.open}–${restaurant.operatingHours.close}`,
      label: rest("hoursLabel"),
    },
  ];

  return (
    <section
      className="le-hero"
      aria-labelledby="le-hero-title"
      style={heroMotionStyle}
    >
      <div className="le-hero-stage">
        <HeroFrames />

        <p className="le-hero-rail hero-seq" style={sequenceStyle(1)}>
          <span>{t("placeTag")}</span>
          <span className="le-hero-rail-rule" aria-hidden="true" />
        </p>

        <div className="le-hero-inner">
          <p className="le-hero-kicker hero-seq" style={sequenceStyle(2)}>
            {t("heroKicker")}
          </p>
          <h1
            id="le-hero-title"
            className="le-display le-hero-title hero-seq"
            style={sequenceStyle(3)}
          >
            {t("heroTitle")}
          </h1>
          <p className="le-hero-sub hero-seq" style={sequenceStyle(4)}>
            {t("heroSubtitle")}
          </p>
          <div className="le-hero-actions hero-seq" style={sequenceStyle(5)}>
            <Link href="/book" className="hero-cta hero-cta-primary">
              {nav("bookNow")} <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/experiences" className="hero-cta hero-cta-secondary">
              {t("secondaryCta")}
            </Link>
          </div>
        </div>

        <dl
          className="hero-glass-stats hero-seq"
          style={sequenceStyle(6)}
        >
          {facts.map(({ Icon, value, label }) => (
            <div key={label}>
              <Icon size={18} aria-hidden="true" />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
