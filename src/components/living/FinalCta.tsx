import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

export function FinalCta() {
  const t = useTranslations("finalCta");
  const home = useTranslations("home");

  return (
    <section className="le-close le-grain" aria-labelledby="le-close-title">
      <div className="le-close-bloom" aria-hidden="true" />
      <div className="le-wrap le-close-inner">
        <div className="le-close-copy">
          <Reveal>
            <p className="le-note le-note-light">{home("heroKicker")}</p>
            <h2 id="le-close-title" className="le-display">{t("heading")}</h2>
          </Reveal>
          <Reveal className="le-close-body" delayMs={MOTION.stagger.line}>
            <p>{t("body")}</p>
          </Reveal>
          <Reveal className="le-close-actions" delayMs={MOTION.stagger.line * 2}>
            <Link href="/book" className="le-cta le-cta-light">{t("primaryCta")} <span aria-hidden="true">↗</span></Link>
            <Link href="/#experiences" className="le-link">{t("secondaryCta")}</Link>
          </Reveal>
          <Reveal delayMs={MOTION.stagger.line * 3}>
            <p className="le-close-location">KHAO MAI KAEO · CHON BURI · THAILAND</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
