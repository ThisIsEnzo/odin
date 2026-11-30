import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { experienceSlugs, getExperienceBySlug } from "@/data/odin/experiences";
import { offerPrice, confirmedHours, durationLabel } from "@/lib/offer";
import { faq } from "@/data/odin/faq";
import { siteConfig } from "@/data/odin/site";

const camel = (id: string) => id.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

export function generateStaticParams() {
  return experienceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) return {};
  const tx = await getTranslations({ locale, namespace: "experiences" });
  const title = tx(camel(experience.id) + ".title");
  return {
    title,
    description: tx(camel(experience.id) + ".shortDescription"),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((supportedLocale) => [
        supportedLocale, "/" + supportedLocale + "/experiences/" + slug,
      ])),
    },
  };
}

export default async function ExperienceDetail({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const experience = getExperienceBySlug(slug);
  if (!experience) notFound();
  setRequestLocale(locale);

  const tx = await getTranslations("experiences");
  const tc = await getTranslations("experienceCard");
  const bp = await getTranslations("booking.pricing");
  const pricing = await getTranslations("pricing");
  const t = await getTranslations("catalogue");
  const tf = await getTranslations("faq");

  const title = tx(camel(experience.id) + ".title");
  const price = offerPrice(experience);
  const hours = confirmedHours(experience);
  const durations = durationLabel(experience);
  const capacity = experience.booking?.model === "capacity_unit" ? experience.booking : undefined;
  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="cat-page detail-page">
      <section className="detail-hero">
        <div className="detail-hero-media">
          <Image
            src={experience.bookingImage ?? "/images/gallery/odin-gallery-01.jpg"}
            alt={title}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="le-wrap detail-hero-copy">
          <p className="le-note le-note-light">{t("kicker")}</p>
          <h1 className="le-display">{title}</h1>
          <p>{tx(camel(experience.id) + ".shortDescription")}</p>
          <Link href={"/book?experience=" + encodeURIComponent(experience.id)} className="le-cta le-cta-light">{tc("bookCta")} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <div className="le-wrap detail-body">
        <section aria-labelledby="detail-glance">
          <h2 id="detail-glance" className="le-display">{t("glance")}</h2>
          <dl className="detail-facts">
            <div>
              <dt>{bp("duration")}</dt>
              <dd>{durations.length ? durations.map((minutes) => bp("minutes", { count: minutes })).join(" / ") : bp("durationPending")}</dd>
            </div>
            <div>
              <dt>{price ? bp("startsFrom") : bp("price")}</dt>
              <dd>{price ? <>{money(price.amount, price.currency)} · {pricing("unit." + price.unit)}</> : tc("pricePending")}</dd>
            </div>
            {hours ? <div><dt>{t("hoursLabel")}</dt><dd>{tc("hours", { open: hours.open, close: hours.close })}</dd></div> : null}
            {experience.restrictions.maxWeightKg !== undefined ? (
              <div><dt>{tc("maxWeight", { max: experience.restrictions.maxWeightKg })}</dt><dd>{experience.restrictions.maxWeightKg} kg</dd></div>
            ) : null}
            {capacity ? <div><dt>{t("capacity")}</dt><dd>{bp("capacityNote", { max: capacity.maxGuestsPerUnit })}</dd></div> : null}
          </dl>
          <p className="cat-footnote">{bp("managerNotice")}</p>
        </section>

        <section aria-labelledby="detail-faq">
          <h2 id="detail-faq" className="le-display">{tf("heading")}</h2>
          <div className="le-qlist">
            {faq.map((item) => <FaqRow key={item.id} namespace={item.translationNamespace} />)}
          </div>
        </section>

        <div className="detail-cta">
          <Link href="/experiences" className="le-link">{t("backToAll")}</Link>
          <Link href={"/book?experience=" + encodeURIComponent(experience.id)} className="le-cta">{tc("bookCta")} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
  );
}

async function FaqRow({ namespace }: { namespace: string }) {
  const t = await getTranslations(namespace);
  return (
    <details className="le-q">
      <summary><span>{t("question")}</span><i aria-hidden="true">+</i></summary>
      <div className="le-qwrap"><div><p>{t("answer", { distance: siteConfig.locationDistanceFromPattaya })}</p></div></div>
    </details>
  );
}
