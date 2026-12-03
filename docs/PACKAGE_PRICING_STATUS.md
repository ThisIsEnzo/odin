# Booking V3 packages and confirmed pricing

Baseline: `booking/simplified-request-flow` at `c999596458478013baced01f014641a26bd61433`; existing PR #4. Source recovered from GitHub commit/tree/blob APIs, including exact original text hashes. No old archives used. Binary resources unavailable through the UTF-8 connector are retained unchanged in the base Git tree. No merge, rebase, deployment or live notification send.

## Package selection

The old homepage CTA lost the package ID; the route passed an ID only as informational context. V3 draft/schema, estimate and persistence supported activities only. CTAs now carry the canonical ID, the form initializes a real package selection, and all three packages can be added/removed directly. Package components appear in Form and Review; Edit and submission retain them. Package-only requests are valid, empty requests are rejected, and malformed IDs, duplicate packages, missing/extra/reordered components and forged canonical quantities are rejected. Unknown client pricing fields are stripped.

Confirmed composition:

| Package | Components |
|---|---|
| All Inclusive | Horse Riding, ATV, Sauna |
| Adventure Day | ATV, Horse Riding |
| Couple Escape | Horse Riding for **2 riders**, Sauna |

Restaurant inclusion is configured per package: All Inclusive and Couple Escape include Restaurant; Adventure Day does not. Couple Escape is configured for two Horse riders and two Sauna guests. This records the latest package composition requested by the business owner; Sauna's quantity/billing basis and final arrangements still require operational confirmation.

Package component durations remain absent by default because a package-specific duration has not been approved. For standalone activity selections, the form now preselects the least expensive approved tier: Horse 60 minutes, Pony 60 minutes and ATV 30 minutes. Mock or pending-basis tiers (including Sauna) are never selected automatically. Guests may still choose another approved duration, and package durations remain Manager to confirm.

## Pricing and business inputs

| Activity | Confirmed tiers (THB) | Billing |
|---|---|---|
| Horse | 60: 1200; 90: 1600; 120: 2000 | Per rider; 2 × 90 = 3200 |
| Pony | 60: 600; 90: 800; 120: 1000 | Per rider |
| ATV | 30: solo 600 / shared 900; 60: solo 1000 / shared 1500 | Occupancy per ATV |
| Sauna | 60: 600; 90: 800; 120: 1000 | **Pending**, never multiplied by guests |

ATV validates `ceil(guests / 2) <= vehicles <= guests`. Shared vehicles = guests − vehicles; solo vehicles = 2 × vehicles − guests. For 5 guests, 30-minute totals are 2400 / 2700 / 3000 for 3 / 4 / 5 vehicles. Five guests with three ATVs at 60 minutes = 4000. Unknown 90/120-minute ATV prices remain pending and cannot be submitted as approved durations.

Horse/Pony 90/60 kg limits remain information on V3 cards; no weight input was introduced.

The existing fixed-price package architecture is preserved as explicit `pricingMode: fixed`. No fixed package price has been confirmed. Legacy mock amounts were removed; internal zero placeholders are marked mock and never rendered or billed as zero. All production packages remain Manager to confirm. Explicit `sum_components` support is available for future approved configuration and tested; switching to it is a business decision. Component totals remain pending whenever any billing basis/duration is unknown; no partial grand total is fabricated.

Package `discountPercent` is configured as 10% for All Inclusive, 10% for Adventure Day and 15% for Couple Escape, using the existing exact basis-point promotion planner. The default stacking policy remains **EXCLUSIVE**; `discountStacking` and optional `discountStackingGroup` can explicitly select STACKABLE or BEST_ONLY. A percentage badge may be displayed while the package price is pending, but the site must not show an invented old/new amount or a monetary deduction. A struck-through original price and calculated discounted amount are shown only when an approved fixed package price is configured. If pricing remains mock/pending, the request estimate and notification must keep the amount as Manager to confirm.

Remaining business inputs: approved fixed package prices (or explicit approval for component-sum mode), package-specific component durations, Sauna billing basis and final Sauna/package arrangements.

## Authority, persistence and notifications

V3 adds optional `packages: [{packageId, components}]`. The API validates canonical structure/counts; calculation re-expands canonical components and accepts only valid requested duration facts. Client amounts, eligibility and promotion IDs are never authoritative.

Backend recalculates immediately before persistence. Existing immutable estimate/outbox snapshots now include package IDs, composition, counts, durations, pricing mode, base amounts and separate package discount results. The general promotion snapshot keeps combined subtotal/discount/final totals and general promotion results. Exact integer money arithmetic and server submission dates are preserved.

Additive migration **0003_petite_xavin.sql** adds nullable `bookings.request_packages` JSONB. Old migrations and V2 stored shapes are unchanged. Apply this migration before deploying the updated API. PostgreSQL inserts package-only requests without attempting an empty activity insert. Stored read-back produces the staff outbox and delivery plans inside the same transaction. Idempotent replay returns the original snapshot before recalculating mutable config.

Staff text includes package name/ID, included activities, counts, ATV units, requested/pending durations, package discounts, general promotions and known/pending total. Standalone ATV messages also include frozen solo/shared quantities and amounts. LINE/WhatsApp providers remain transport-only; no provider code changed.

## Verification

- `npm test`: **296 passing**, 14 files; includes 34 confirmed-price/package cases, 30 React cases, package-only PostgreSQL-engine round-trip/discount/outbox/replay and historical V2 migration compatibility.
- `npm run typecheck`: passed.
- `npm run build`: passed, webpack production build.
- `python scripts/check_i18n_parity.py`: **329 keys**, EN/RU/TH/ZH parity.
- `git diff --check`: passed.
- Chromium **153.0.8010.0**, 65 checks: 390/1440 widths, Horse/Pony/ATV/Sauna, known and pending totals, three package selections/remove/Edit/Review, canonical payloads, four locales, positive package discount fixtures, API receipt and server discount snapshots, no horizontal overflow or page exception.

Browser limits: the cloud browser and local subprocesses could not reach the workspace Next server over localhost. Therefore Chromium rendered the actual BookingFlow + NextIntl + generated production CSS in an isolated harness. Submissions were intercepted and routed to the **real createBookingHandler and InMemoryBookingRepository**, with no live transport. This verifies real browser interaction and backend calculation, not Next routing/HTTP deployment integration. Unavailable photography produced expected 404s. Mobile package Review and desktop known-price Review screenshots were visually inspected. Header/footer imagery, route-level staging, physical devices, Safari/Firefox and dedicated PostgreSQL concurrency were not certified by this pass. Existing PR merge conflicts remain untouched.
