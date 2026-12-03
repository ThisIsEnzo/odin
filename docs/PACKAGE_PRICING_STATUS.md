# Booking V3 packages and confirmed pricing

Baseline: `booking/simplified-request-flow` at `c999596458478013baced01f014641a26bd61433`; existing PR #4. Source recovered from GitHub commit/tree/blob APIs, including exact original text hashes. No old archives used. Binary resources unavailable through the UTF-8 connector are retained unchanged in the base Git tree. No merge, rebase, deployment or live notification send.

## Package selection

Packages are fixed-price offers. Included activities, duration tiers, participant counts and ATV quantity are part of the canonical package definition. The request form lets a guest add or remove an entire package; it does not let them change its components, duration, guest counts or price. The server schema rejects altered/missing/reordered package components and modified preset values.

| Package | Fixed inclusions | Base subtotal | Discount | Customer price |
|---|---|---:|---:|---:|
| All Inclusive | Horse 1 × 30 min; ATV 1 solo × 30 min; Sauna 1 × 60 min; 1 Restaurant meal | ฿2,200 | 10% | **฿1,980** |
| Adventure Day | ATV 1 solo × 30 min; Horse 1 × 30 min | ฿1,400 | 10% | **฿1,260** |
| Couple Escape | Horse 2 × 30 min; Sauna 2 × 60 min; 2 Restaurant meals | ฿3,200 | 15% | **฿2,720** |

Package prices are fixed. The displayed customer price is the base subtotal after the configured package discount. The UI does not show 'From' for packages and no selected package control can alter the fixed inputs.

## Pricing and business inputs

| Activity | Approved tiers (THB) | Billing |
|---|---|---|
| Horse Riding | 30: 800; 60: 1500; 90: 2200 | Per rider; maximum rider weight 90 kg |
| Pony | 60: 600; 90: 800; 120: 1000 | Per rider; existing 60 kg limit unchanged |
| ATV | 30: solo 600 / shared 900; 60: solo 1000 / shared 1500; 120: solo 1800 | Per vehicle; maximum weight 120 kg; shared 120-minute pricing remains pending |
| Sauna | 60: 500; 120: 900 | **Per person** |
| Restaurant | 300 per person, per meal | Charged only when included in a package |

ATV retains the existing occupancy arithmetic for 30/60-minute tiers: shared vehicles = guests − vehicles; solo vehicles = 2 × vehicles − guests. The 120-minute tier is solo-only. If any 120-minute vehicle has two occupants, the estimate remains pending rather than applying the solo rate to a shared vehicle.

Sauna uses `quantityBasis: participant` and a per-person booking model. One guest pays ฿500 for 60 minutes; two guests pay ฿1,000. The 120-minute rate is ฿900 per person.

Restaurant meals use the fixed package party size, never a sum of guests across activities. The per-person meal amount is ฿300.

Package price amounts in canonical data store the base subtotal before the package discount. The existing exact minor-unit promotion planner applies each configured package discount once, with EXCLUSIVE stacking.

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
