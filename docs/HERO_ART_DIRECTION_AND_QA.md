# Hero art direction and QA — Iteration 06C

## Priority

The homepage Hero is the most important visual deliverable in the reference-led redesign. It must establish the quality benchmark for the rest of the site.

Reference: https://www.yachtrentalpattaya.com/

## Current implementation decisions

- Retain the existing authentic ON GROUND Hero asset: `public/images/hero/odin-hero-2.jpg`.
- Keep a full-width photographic stage below the established ON GROUND navigation.
- Use a stronger left-to-right darkening gradient for text contrast and a lower vignette for the CTA/facts area.
- Maintain a left-aligned editorial message, one primary request action and one experience-discovery action.
- Use existing localized proof facts only: approximate distance from Pattaya and number of bookable experiences.
- Use responsive type sizes and separate desktop/mobile gradient, spacing and image crop rules.
- Keep the original ON GROUND brand palette and wordmark; do not reproduce Bluewater's logo, colors or page composition.
- Render the Hero heading as complete localized text rather than a whitespace-based word animation, avoiding incorrect segmentation for Thai and Chinese.

## Asset assessment limitation

The existing Hero asset is retained from the current implementation. The repository source marks the local photography as authentic, but this session could not inspect the binary image pixels in a local browser/editor. Its focal point, sharpness and exact mobile crop therefore still require visual confirmation. If it is not strong enough, request a new real property photograph rather than substituting stock or generated imagery.

## Required visual QA before merge

Capture and inspect the real rendered homepage at:

- Desktop: 1280 × 800, 1440 × 900, 1920 × 1080.
- Mobile: 360 × 800, 390 × 844, 430px width.

Check:

- Hero image fills the frame without stretching or an awkward crop.
- The main subject remains visible on desktop and mobile.
- Text does not cover the focal subject and remains readable.
- The heading and supporting line have balanced line lengths.
- Primary and secondary actions remain visually distinct and discoverable.
- The proof rail does not collide with the CTA or become too dense on mobile.
- Header/Hero transition, safe areas and next-section seam feel deliberate.
- Reduced-motion mode leaves all content visible immediately.
- No horizontal overflow or browser console errors.

Reference-vs-implementation screenshots were not captured in this implementation session. The Hero quality gate is therefore documented but not marked passed.
