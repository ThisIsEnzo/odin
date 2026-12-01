import { useTranslations } from "next-intl";
import { siteConfig } from "@/data/odin/site";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

export function Location() {
  const t = useTranslations("location");

  return (
    <section id="location" className="le-find" aria-labelledby="le-location-title">
      <div className="le-wrap le-find-grid">
        <div className="le-find-copy">
          <Reveal>
            <h2 id="le-location-title" className="le-display">{t("heading")}</h2>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line}>
            <p className="le-body">{t("body")}</p>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line * 2}>
            <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="le-link le-directions">
              {t("openInMaps")} <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>
        <Reveal className="le-map" delayMs={MOTION.stagger.line * 3}>
          <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="le-map-fallback">
            {t("openInMaps")} <span aria-hidden="true">↗</span>
          </a>
          <iframe
            src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s2612557755843089553"
            title={`${t("heading")} — ON GROUND, Khao Mai Kaeo`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
