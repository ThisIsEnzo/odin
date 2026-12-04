import type { RestaurantInfo } from "@/types/domain";

/**
 * Operating hours and the package meal price are owner-supplied business inputs.
 * averageSpend remains MOCK. Menu content itself is not yet defined — see
 * /docs/MOCK_DATA.md §5.
 */
export const restaurant: RestaurantInfo = {
  translationNamespace: "restaurant",
  operatingHours: { open: "07:00", close: "23:00" },
  averageSpend: { min: 500, max: 800, currency: "THB", unit: "person" },
  mealPrice: { amount: 300, currency: "THB", unit: "person" },
  // Not specified anywhere in CLAUDE.md — left empty rather than invented.
  // Populate once the business confirms cuisine style.
  cuisineTags: [],
  menu: { isMock: true },
};
