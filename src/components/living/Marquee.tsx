import { useTranslations } from "next-intl";
import { experiences } from "@/data/odin/experiences";
import { restaurant } from "@/data/odin/restaurant";

/** Decorative editorial ribbon; all labels come from the active locale. */
export function Marquee() {
  const t = useTranslations();
  const labels = [
    ...experiences.map((experience) =>
      t(`${experience.translationNamespace}.title`),
    ),
    t(`${restaurant.translationNamespace}.title`),
    t("home.placeTag"),
  ];
  const run = labels.map((label) => label.toUpperCase()).join("  •  ");
  const continuous = `${run}  •  ${run}  •  `;

  return (
    <div className="hero-marquee" aria-hidden="true">
      <div className="hero-marquee-track">
        <span>{continuous}</span>
        <span>{continuous}</span>
      </div>
    </div>
  );
}
