# Hero — art direction and QA

## Priority
The homepage Hero is the primary visual deliverable in Iteration 06C and sets the quality benchmark for ON GROUND.
Reference: https://www.yachtrentalpattaya.com/

## Direction
The arrival-frame composition uses one dominant authentic farm photograph, a left-anchored editorial column (kicker, heading, supporting line, two ranked actions), a restrained desktop location rail, and a linen arrival strip with existing facts: distance from Pattaya, restaurant hours and count of bookable experiences. It retains THE LIVING ESTATE palette and does not copy Bluewater branding or media.

The heading is rendered as complete localized text; no whitespace-based SplitText segmentation is used for Thai or Chinese.

## Selected source image
- `public/images/hero/odin-hero-2.jpg`, 2752 × 1536 (16:9), approximately 3.9 MB.
- Supplied asset assessment: wide sunset farm scene, pavilion on the right, people and horse near the middle, mountains and open sky above.
- `odin-hero-3.jpg` is a byte-identical duplicate of the restaurant image and remains assigned to Restaurant.

The Hero uses Next.js Image with `priority`, `sizes="100vw"` and quality 82. Actual optimized response size and LCP have not been measured. The existing image optimizer requires `sharp` and was not run.

## Responsive composition
Desktop uses a stage accounting for the header and arrival strip, with a focal point starting at 50% 58%. Mobile uses a CSS crop at 58% 52%, a shorter stage, hidden vertical rail and full-width primary action. The facts stack on narrow screens and become three columns from 768px. Thai and Chinese use locale-specific line-height and neutral letter spacing.

No dedicated mobile crop is present. The CSS crop is a reasoned fallback, not a substitute for a purpose-shot portrait image.

## Motion and accessibility
A restrained 1.6-second image settle is disabled under `prefers-reduced-motion`. Heading and actions are ordinary text and links and do not depend on animation.

## Verification status — NOT PASSED
- Reference screenshots at 1440 × 900, 1920 × 1080 and 390 × 844 were not captured.
- Implementation screenshots at 1280 × 800, 1440 × 900, 1920 × 1080, 360 × 800, 390 × 844 and 430px were not captured.
- No rendered browser comparison was performed.
- Typecheck, unit tests and production build were not run.
- Image focal point, text/photo collision, contrast, mobile crop, strip wrapping and LCP remain unverified.

## Required follow-up before merge
1. Run `npm ci`, `npm run typecheck`, `npm test` and `npm run build`.
2. Capture the viewport matrix above in EN, RU, TH and ZH on the real Preview build.
3. Compare composition quality against the reference without imitating its brand.
4. Check subject visibility, contrast, CTA position, arrival-strip wrapping, reduced motion and console errors.
5. Measure Hero response size and LCP; optimize based on measurement.
6. If mobile framing is weak, request a real portrait-oriented farm photo (4:5 or 3:4); do not use stock or generated imagery as venue photography.
