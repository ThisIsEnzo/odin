# Iteration 06C — Reference-led website redesign

## Objective

Improve the commercial structure and experience-discovery journey of ON GROUND using Bluewater Yacht Rental Pattaya as an information-architecture and conversion benchmark, while retaining the distinct THE LIVING ESTATE identity.

## Base and dependency

- Base: `main` at `5c9417760ffaa7b1c884a2dfbb7abb734d5a7f0e`.
- PR #21 (Iteration 06B) was merged into this base.
- Booking V3 is retained.

## Implemented scope

### Hero — primary visual quality gate

- Retains the existing authentic local image `/images/hero/odin-hero-2.jpg`; no stock, reference-site or generated venue imagery was introduced.
- Strengthens the image/typography composition, overlay hierarchy, title scale and supporting-copy measure.
- Adds a restrained two-fact proof rail from existing canonical data: approximate distance from Pattaya and count of bookable experiences.
- Uses the same responsive Hero content model with deliberately different desktop/mobile spacing, gradient and crop rules.
- Removes word-splitting animation from the Hero heading so Thai and Chinese text are not treated as a single whitespace-delimited word sequence.
- The Hero has a separate visual QA record. Browser screenshot comparison remains outstanding; do not describe visual acceptance as complete until it is inspected at the required viewports.

### Experiences discovery

- Adds `/[locale]/experiences` as a standalone catalogue for canonical bookable activities.
- Adds `/[locale]/experiences/[slug]` for the four current activity slugs.
- Each card/detail page uses canonical data and the existing `offerPrice()`, `confirmedHours()` and `durationLabel()` helpers.
- Unconfirmed price/duration information remains a translated manager-confirmation state.
- Detail pages show only supported facts such as confirmed hours, documented weight maxima and canonical ATV capacity behavior.
- Every request CTA deep-links to `/book?experience={id}`.

### Conversion and visit planning

- Adds a translated three-step "How it works" section with accurate request-not-confirmation language.
- The homepage and shared desktop/mobile navigation point to the real Experiences catalogue.
- Adds an "Explore all experiences" action after the homepage selection.
- Corrects PlanVisit's heading hierarchy and adds a visit-request CTA. The directions link remains separate.
- Fixes the desktop Experiences mirrored-column width defect by using equal-width tracks; flipping swaps placement, not the track proportions.
- Reduces the desktop editorial Statement typography without globally shrinking site typography.

## Deliberately preserved

- Booking V3 form and request payload.
- API routes, schema, server validation, idempotency and duplicate protection.
- Pricing and promotion logic.
- Persistence, database schema, transactional outbox and notification transports.
- Request-received semantics: a request is not a confirmed reservation.
- Existing mock/provenance guards.
- Official ON GROUND branding and authentic local image assets.

## Owner confirmation policy

All remaining business-owner confirmations are deferred to 06H, immediately before deployment. 06C–06G must not wait for these answers or invent missing values. Mock address/contact data and unsupported menu, policy, package-price or availability information remain hidden or explicitly pending.

## Localization

Adds translated `plan`, `catalogue` and `process` namespaces and the ATV capacity note in EN / RU / TH / ZH. Existing translation keys remain intact.

## Validation status

- Source and JSON changes are authored against the verified main SHA above.
- Automated tests, typecheck, production build and browser screenshots must be run against the resulting PR branch/Preview before merge.
- No local package execution or real browser viewport QA is claimed in this GitHub-authoring workflow.
- Reference research used accessible page content; browser-rendered reference screenshots were not captured.
