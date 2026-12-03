import type { RestaurantInfo } from "@/types/domain";

/**
 * operatingHours and the owner-provided meal price are confirmed. averageSpend
 * remains an indicative/mock field; menu content is not yet defined.
 */
export const restaurant: RestaurantInfo = {
  translationNamespace: "restaurant",
  operatingHours: { open: "07:00", close: "23:00" },
  mealPrice: { amount: 300, currency: "THB", unit: "person" },
  averageSpend: { min: 500, max: 800, currency: "THB", unit: "person" },
  // Not specified anywhere in CLAUDE.md — left empty rather than invented.
  // Populate once the business confirms cuisine style.
  cuisineTags: [],
  menu: { isMock: true },
};
