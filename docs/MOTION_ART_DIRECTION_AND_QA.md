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
