import { useTranslations } from "next-intl";
import { reviews } from "@/data/odin/reviews";
import { Reveal } from "@/components/motion/Reveal";
import { MOTION } from "@/lib/motion";

export function GuestStories() {
  const t = useTranslations("reviews");
  const real = reviews.filter((review) => review.isRealTestimonial);

  return (
    <section id="stories" className="le-guest" aria-labelledby="le-guest-title">
      <div className="le-wrap">
        {real.length > 0 ? (
          <>
            <Reveal>
              <p className="le-note">06</p>
              <h2 id="le-guest-title" className="le-display">{t("heading")}</h2>
            </Reveal>
            <ul className="le-guest-list">
              {real.map((review, index) => (
                <li className="le-guest-entry" key={review.id}>
                  <Reveal delayMs={index * MOTION.stagger.line}>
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
              <Reveal>
                <p className="le-note">{t("heading")}</p>
                <h2 id="le-guest-title" className="le-display">{t("comingSoonTitle")}</h2>
              </Reveal>
              <Reveal delayMs={MOTION.stagger.line}>
                <p className="le-body">{t("comingSoonBody")}</p>
              </Reveal>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
