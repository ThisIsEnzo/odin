import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { bookableExperiences } from "@/data/odin/experiences";
import { offerPrice, confirmedHours, durationLabel } from "@/lib/offer";

const camel = (id: string) => id.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "catalogue" });
  return {
    title: t("title"),
    description: t("intro"),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((supportedLocale) => [
        supportedLocale, "/" + supportedLocale + "/experiences",
      ])),
    },
  };
}

export default async function ExperiencesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalogue");
  const tx = await getTranslations("experiences");
  const tc = await getTranslations("experienceCard");
  const bp = await getTranslations("booking.pricing");
  const pricing = await getTranslations("pricing");
  const money = (amount: number, currency: string) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

  return (
    <div className="cat-page">
      <div className="le-wrap">
        <header className="cat-head">
          <p className="le-note">{t("kicker")}</p>
          <h1 className="le-display cat-title">{t("title")}</h1>
          <p className="le-body cat-intro">{t("intro")}</p>
        </header>

        <div className="cat-grid">
          {bookableExperiences().map((experience) => {
            const price = offerPrice(experience);
            const hours = confirmedHours(experience);
            const durations = durationLabel(experience);
            const title = tx(camel(experience.id) + ".title");
            return (
              <article className="cat-card" key={experience.id}>
                <div className="cat-media">
                  <Image
                    src={experience.bookingImage ?? "/images/gallery/odin-gallery-01.jpg"}
                    alt={title}
                    fill
                    sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw"
                  />
                </div>
                <div className="cat-body">
                  <h2 className="le-display">{title}</h2>
                  <p className="cat-desc">{tx(camel(experience.id) + ".shortDescription")}</p>
                  <dl className="cat-facts">
                    <div>
                      <dt>{bp("duration")}</dt>
                      <dd>{durations.length ? durations.map((minutes) => bp("minutes", { count: minutes })).join(" / ") : bp("durationPending")}</dd>
                    </div>
                    <div>
                      <dt>{price ? bp("startsFrom") : bp("price")}</dt>
                      <dd>
                        {price
                          ? <><span className="cat-amount">{money(price.amount, price.currency)}</span> <span className="cat-unit">{pricing("unit." + price.unit)}</span></>
                          : <span className="cat-pending">{tc("pricePending")}</span>}
                      </dd>
                    </div>
                    {hours ? <div><dt>{t("hoursLabel")}</dt><dd>{tc("hours", { open: hours.open, close: hours.close })}</dd></div> : null}
                  </dl>
                  <div className="cat-actions">
                    <Link href={"/experiences/" + experience.slug} className="le-link">{t("details")}</Link>
                    <Link href={"/book?experience=" + encodeURIComponent(experience.id)} className="le-cta">{tc("bookCta")}</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="cat-footnote">{bp("managerNotice")}</p>
      </div>
    </div>
  );
}
