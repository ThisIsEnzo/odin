import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { restaurant } from "@/data/odin/restaurant";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";
import { SectionIntro } from "@/components/living/SectionIntro";

export function Restaurant() {
  const t = useTranslations(restaurant.translationNamespace);

  return (
    <section id="restaurant" className="le-table" aria-labelledby="le-table-title">
      <Reveal className="le-table-media" variant="image">
        <Image src="/images/restaurant/odin-restaurant.jpg" alt={t("title")} fill
          sizes="(min-width:1024px) 58vw, 100vw" style={{ objectPosition: "center 55%" }} />
      </Reveal>
      <div className="le-table-copy">
        <SectionIntro
          className="le-table-intro"
          note="04"
          light
          titleId="le-table-title"
          title={t("title")}
          body={t("description")}
          bodyClassName="le-table-description"
        />
        <Reveal className="le-table-facts" delayMs={MOTION.stagger.line * 3}>
          <p className="le-table-hours">{t("hoursLabel")} · {restaurant.operatingHours.open}–{restaurant.operatingHours.close}</p>
          <p className="le-table-menu">{t("menuComingSoon")}</p>
        </Reveal>
        <Reveal delayMs={MOTION.stagger.line * 4}>
          <Link href="/book" className="le-cta le-cta-light le-table-cta">
            {t("cta")} <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
