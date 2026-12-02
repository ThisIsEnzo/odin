import { useTranslations } from "next-intl";
import { reviews } from "@/data/odin/reviews";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";
import { SectionIntro } from "@/components/living/SectionIntro";

export function GuestStories() {
  const t = useTranslations("reviews");
  const real = reviews.filter((review) => review.isRealTestimonial);

  return (
    <section id="stories" className="le-guest" aria-labelledby="le-guest-title">
      <div className="le-wrap">
        {real.length > 0 ? (
          <>
            <SectionIntro
              note="06"
              titleId="le-guest-title"
              title={t("heading")}
            />
            <ul className="le-guest-list">
              {real.map((review, index) => (
                <li className="le-guest-entry" key={review.id}>
                  <Reveal delayMs={index * MOTION.stagger.item}>
                    <p className="le-guest-stars" aria-label={`${review.rating} out of 5 stars`}>
                      <span aria-hidden="true">{"★".repeat(review.rating)}</span>
                    </p>
                    <p className="le-guest-author">{review.authorName}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="le-guest-empty">
            <span className="le-guest-mark" aria-hidden="true">&ldquo;</span>
            <div>
              <SectionIntro
                note={t("heading")}
                titleId="le-guest-title"
                title={t("comingSoonTitle")}
                body={t("comingSoonBody")}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
