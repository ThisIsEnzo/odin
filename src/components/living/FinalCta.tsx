import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";
import { SectionIntro } from "@/components/living/SectionIntro";

export function FinalCta() {
  const t = useTranslations("finalCta");
  const home = useTranslations("home");

  return (
    <section className="le-close le-grain" aria-labelledby="le-close-title">
      <div className="le-close-bloom" aria-hidden="true" />
      <div className="le-wrap le-close-inner">
        <div className="le-close-copy">
          <SectionIntro
            note={home("heroKicker")}
            light
            titleId="le-close-title"
            title={t("heading")}
            body={t("body")}
            bodyClassName="le-close-body"
          />
          <Reveal className="le-close-actions" delayMs={MOTION.stagger.line * 3}>
            <Link href="/book" className="le-cta le-cta-light">{t("primaryCta")} <span aria-hidden="true">↗</span></Link>
            <Link href="/#experiences" className="le-link">{t("secondaryCta")}</Link>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line * 4}>
            <p className="le-close-location">KHAO MAI KAEO · CHON BURI · THAILAND</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
