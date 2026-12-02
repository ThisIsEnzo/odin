import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

const STEPS = ["one", "two", "three"] as const;

export function ProcessSteps() {
  const t = useTranslations("process");
  return (
    <section id="how-it-works" className="proc" aria-labelledby="proc-title">
      <div className="le-wrap">
        <Reveal>
          <p className="le-note">{t("kicker")}</p>
          <h2 id="proc-title" className="le-display proc-title">{t("title")}</h2>
        </Reveal>
        <ol className="proc-steps">
          {STEPS.map((key, index) => (
            <li key={key}>
              <Reveal delayMs={index * MOTION.stagger.line}>
                <span className="proc-num" aria-hidden="true">0{index + 1}</span>
                <h3 className="le-display">{t("steps." + key + ".title")}</h3>
                <p className="le-body">{t("steps." + key + ".body")}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="proc-foot" delayMs={MOTION.stagger.line * 2}>
          <p className="le-body">{t("notice")}</p>
          <Link href="/book" className="le-cta">{t("cta")} <span aria-hidden="true">↗</span></Link>
        </Reveal>
      </div>
    </section>
  );
}
