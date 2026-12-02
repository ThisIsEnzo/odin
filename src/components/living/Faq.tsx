import { useTranslations } from "next-intl";
import { siteConfig } from "@/data/odin/site";
import { faq } from "@/data/odin/faq";
import type { FAQItem } from "@/types/domain";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";
import { SectionIntro } from "@/components/living/SectionIntro";

export function Faq() {
  const t = useTranslations("faq");
  if (!faq.length) return null;

  return (
    <section id="faq" className="le-faq" aria-labelledby="le-faq-title">
      <div className="le-wrap le-faq-grid">
        <SectionIntro
          className="le-faq-rail"
          note="07"
          titleId="le-faq-title"
          title={t("heading")}
        />
        <div className="le-qlist">
          {faq.map((item, index) => (
            <Reveal key={item.id} className="le-q-reveal" delayMs={index * MOTION.stagger.item}>
              <FaqRow item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqRow({ item }: { item: FAQItem }) {
  const t = useTranslations(item.translationNamespace);

  return (
    <details className="le-q">
      <summary>
        <span>{t("question")}</span>
        <i aria-hidden="true">+</i>
      </summary>
      <div className="le-qwrap">
        <div>
          <p>{t("answer", { distance: siteConfig.locationDistanceFromPattaya })}</p>
        </div>
      </div>
    </details>
  );
}
