import Image from "next/image";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/data/odin/site";
import { experiences } from "@/data/odin/experiences";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

const PILLARS = ["pillarRide", "pillarRest", "pillarTable"] as const;

export function Story() {
  const t = useTranslations("whyOdin");

  return (
    <section className="le-story le-grain" aria-labelledby="le-story-title">
      <div className="le-story-media" aria-hidden="true">
        <Image src="/images/gallery/odin-gallery-01.jpg" alt="" fill sizes="100vw" style={{ objectPosition: "center 42%" }} />
      </div>
      <div className="le-story-scrim" aria-hidden="true" />
      <div className="le-wrap le-story-inner">
        <div className="le-story-copy">
          <Reveal>
            <p className="le-note le-note-light">{t("kicker")}</p>
            <h2 id="le-story-title" className="le-display le-story-quote">{t("heading")}</h2>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line}>
            <p className="le-story-lead">{t("lead")}</p>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line * 2}>
            <p className="le-story-caption">
              <span>{t("distanceNote", { distance: siteConfig.locationDistanceFromPattaya })}</span>
              <span>{t("experienceCount", { count: experiences.length })}</span>
            </p>
          </Reveal>
        </div>
        <div className="le-story-notes">
          {PILLARS.map((key, index) => (
            <Reveal className="le-story-note" key={key} delayMs={index * MOTION.stagger.line}>
              <span className="le-story-mark" aria-hidden="true">✳</span>
              <div>
                <h3>{t(`${key}.title`)}</h3>
                <p>{t(`${key}.description`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
