import type { Experience, Money, Package, OperatingHours } from "@/types/domain";
import { moneyToMinor } from "@/lib/booking/promotions";

/** Return a price only when its canonical provenance flag says it is confirmed. */
export function offerPrice(
  experience?: Experience,
  pack?: Package,
): Money | null {
  if (experience) {
    if (experience.mock.price.isMock) return null;
    const lowestTier = [...(experience.durationOptions ?? [])].sort(
      (a, b) => a.price.amount - b.price.amount,
    )[0];
    return lowestTier?.price ?? experience.price ?? null;
  }

  if (!pack || pack.mock.isMock) return null;
  return pack.price;
}

export type PackageOfferPrice = Money & {
  originalAmount?: number;
  discountPercent?: number;
};

/**
 * Display a configured percentage only against an approved fixed package price.
 * Component-sum packages need their own approved duration/billing inputs first.
 */
export function packageOfferPrice(pack: Package): PackageOfferPrice | null {
  if (pack.pricingMode === "sum_components") return null;
  const base = offerPrice(undefined, pack);
  if (!base || base.currency !== "THB") return null;

  const discountPercent = pack.discountPercent ?? 0;
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) return null;
  if (discountPercent === 0) return base;

  const baseMinor = moneyToMinor(base.amount);
  const basisPoints = moneyToMinor(discountPercent);
  const discountMinor = (BigInt(baseMinor) * BigInt(basisPoints) + 5000n) / 10000n;
  return {
    ...base,
    amount: Number(BigInt(baseMinor) - discountMinor) / 100,
    originalAmount: base.amount,
    discountPercent,
  };
}

/** Hours are public only after explicit confirmation in canonical data. */
export function confirmedHours(experience?: Experience): OperatingHours | null {
  return experience?.hoursConfirmed === true ? experience.operatingHours : null;
}

/** Approved duration options only; a slot interval is never a duration. */
export function durationLabel(experience: Experience): number[] {
  return [...new Set((experience.durationOptions ?? []).map((option) => option.durationMinutes))]
    .sort((a, b) => a - b);
}
