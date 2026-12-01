# ON GROUND — Motion art direction and QA

## Scope

This change continues the merged Hero arrival-frame work from PR #23. It extends the existing motion system rather than replacing it.

Quality benchmark: [Yacht Rental Pattaya](https://www.yachtrentalpattaya.com/), as requested by the project owner. The benchmark is for the quality of the first impression, image presentation, section choreography and interaction polish. This implementation does not copy its branding, content or assets.

**Reference limitation:** a live browser inspection and frame-by-frame timing study of the reference were not available during this implementation. No specific reference animation is claimed as directly observed.

## Existing infrastructure retained

- `src/lib/motion.ts`: existing `MOTION` tokens, reduced-motion helper, touch-layout helper and shared requestAnimationFrame scroll scheduler remain intact; only Hero timing tokens were added.
- `src/components/motion/Reveal.tsx`: reused for section, image-mask and group entrances. Its existing observer, fallback and reduced-motion behavior are unchanged.
- `src/components/motion/Parallax.tsx` and the shared scroll scheduler were not changed.
- Existing `.reveal`, `.reveal-visible`, `.reveal-mask`, `.split-*` CSS classes are reused. No second observer implementation or animation dependency was introduced.

## Changes

1. **Hero**
   - Corrected the location rail spelling to `KHAO MAI KAEO`.
   - Added a CSS-only entrance sequence for kicker, headline, subtitle, actions, arrival strip and desktop rail.
   - Retained the existing image, scrim, layout, copy, CTAs and arrival facts.
   - Moved Hero to a Server Component; translations and links remain server-compatible, and the content remains in the initial HTML.
   - Added desktop/mobile sequence timing and image-settle tokens.

2. **Locale-safe text reveals**
   - Added `src/lib/segment.ts`.
   - Thai, Chinese and Japanese are kept as one unmodified text unit; no artificial spaces are inserted.
   - Other locales use `Intl.Segmenter` when available, preserving punctuation and whitespace exactly, with a whitespace-preserving fallback.
   - Both `Statement` and `SplitText` use the same segmentation helper.
   - Added a finite reveal fallback to `SplitText`.

3. **Homepage section choreography**
   - Reused `Reveal` for staggered experience cards, plan-visit facts, Story copy/notes, the process list, package ledger, restaurant image/copy, gallery mosaic and final CTA.
   - Existing semantic list and button elements remain in place.
   - Existing card/grid layout classes are retained.

## Accessibility and performance

- Hero content is rendered server-side; animation is CSS-only.
- Existing `Reveal` progressive enhancement and reduced-motion behavior are reused.
- Hero entrance animations are explicitly disabled under `prefers-reduced-motion: reduce`.
- No new animation library, scroll listener, requestAnimationFrame loop or parallax implementation was added.
- Booking, API, database, pricing, request-to-book and notification behavior were not changed.

## Validation

- Added unit tests for Thai/Chinese spacing preservation, source-text round-tripping, whitespace and punctuation.
- **Tests, typecheck, lint and production build: NOT RUN in this GitHub-only implementation session.**
- **Browser QA: NOT RUN.** No rendered screenshots or recordings were captured.
- Desktop/mobile viewport and EN/RU/TH/ZH combinations remain to be visually checked.
- Reduced-motion rendering, console output, CLS and mobile overflow remain unverified.

## Review gate

This PR should remain a Draft until CI and rendered browser QA are complete. The intended quality level cannot be claimed from source changes alone; inspect the Hero's first five seconds and the full homepage scroll on desktop and mobile before merge.


## 06C — Hero carousel, glass facts and editorial ribbon

The Hero uses two existing local venue photographs:
- `/images/hero/odin-hero-2.jpg`
- `/images/hero/odin-hero.jpg`

The client-only `HeroFrames` layer cross-fades between them on a seven-second interval. Previous/next controls remain available; rotation pauses while the controls are hovered or contain keyboard focus, and automatic rotation is disabled when `prefers-reduced-motion: reduce` is active. The progress rail is updated directly without a React render on every animation frame.

The glass fact panel contains only the existing bookable-experience count, the configured Pattaya distance, and the confirmed restaurant operating hours. Package count and ratings are intentionally omitted: package prices/configuration are still marked mock, and no verified review score is available.

The location pill is localized in EN / RU / TH / ZH. The moving ribbon is decorative and derives its labels from the existing experience and restaurant translation namespaces plus the localized place label. It is not a second source of business facts.

The homepage header overlays the Hero transparently, then changes to a translucent linen surface when the existing `is-scrolled` state is active. No Header component behavior was changed.

## 06C validation status for this refinement

- Both referenced Hero image paths exist in the repository.
- All four locale JSON files were parsed and updated programmatically.
- Typecheck, unit tests, lint, and production build: **NOT RUN in the GitHub-only implementation session**.
- Browser / visual QA: **NOT RUN**. Confirm the first five seconds, header inversion, slide focal points, marquee motion, keyboard pause, reduced-motion behavior, and responsive overflow at the documented viewports before merging.
- No booking/API/backend or business configuration was changed.


## 06C — card depth and section motion polish

- Removed the additional decorative brand seal from the final CTA; the existing footer lockup remains the seal placement.
- Kept the existing experience-card grid and mirrored two-column composition. Added equal implicit grid rows, full-height card wrappers, a warm sand fallback surface for media, consistent card depth, gentle image zoom and a restrained hover shadow.
- Added `TiltCard` as an inner visual wrapper inside the existing `Reveal` wrapper. The tilt only responds to mouse pointers, resets on pointer leave/cancel, and is disabled by CSS and runtime checks when reduced motion is requested or the device uses touch.
- Added staged section-heading/copy reveals to Experiences, Packages, Process Steps, Location and FAQ. Existing Reveal infrastructure and stagger tokens are reused; experience-card delays use the shared 90ms line stagger.
- Updated the homepage header's unscrolled state to remain transparent while improving navigation contrast with text shadow and a soft linen CTA. The existing scrolled linen-glass state remains.
- Tightened the spacer after the Experiences cards to 2.5rem.
- Booking, pricing, APIs, data and request-to-book behavior were not changed.

### Validation for this refinement

- Source review completed against the current `main` files before editing.
- Footer retains the only `BrandSeal` placement; Final CTA no longer renders a second seal.
- Typecheck, unit tests, lint, production build and browser QA: **NOT RUN** in this GitHub-only editing session.
- Visual checks still required for desktop/tablet/mobile card heights, missing-image fallback appearance, mouse tilt, keyboard behavior, touch devices, reduced motion, header readability at the Hero's light/dark focal points, and the full-page reveal sequence.


## 06C follow-up — transparent Hero header and full section cascade

- Made the unscrolled homepage header background explicitly transparent, including the mineral texture supplied by the shared brand-material class. The existing scrolled state remains a translucent linen surface so navigation contrast is preserved after the Hero.
- Reused the shared Reveal component and 90ms line-stagger token for heading, copy, facts, cards and supporting content across Plan Visit, Experiences, Story, Process Steps, Packages, Restaurant, Gallery, Guest Stories, Location, FAQ and Final CTA.
- Experience cards already use index-based 90ms delays; process steps, package rows, gallery tiles, Story pillars and guest entries now use the same cadence. Plan Visit facts, Story copy and Restaurant/Location/Final CTA groups also enter in deliberate stages.
- Kept ordered/unordered list semantics by placing Reveal inside existing list items.
- No business data, prices, booking behavior, API contracts or persistence behavior changed.

### Validation

- Source edits were based on PR #26 head dfefe8d64001586bf6ceae8fa46c895c085f0242.
- Typecheck, unit tests, lint, production build and browser QA: **NOT RUN** in this GitHub-only editing session.
- Check the unscrolled transparent header over the Hero and the matte-glass state after scroll.
- Verify the full cascade at desktop and mobile sizes, including Thai/Chinese content density and reduced-motion behavior.

- Preserved the Story pillar divider rhythm after adding per-item Reveal wrappers; only the first pillar omits the top divider.


## 06C follow-up — Hero/header overlap and catalogue surface

- Removed the top padding that left the Hero's solid charcoal fallback visible behind the transparent header. The Hero still uses a negative top margin equal to the responsive header height, so the image stage now begins at the top edge under the header instead of starting below a padded spacer.
- Kept the header's existing height transition and scroll state: transparent over the Hero at the top; translucent linen glass at scroll positions beyond the existing threshold; transparent again when returning to the top. No zero-height header workaround was introduced.
- Made the Experiences catalogue main area a column flex container and its linen page surface a flexible child, so the background fills the available viewport area and continues to the footer when content is shorter than the viewport.
- No route, content, booking or business data behavior changed.
