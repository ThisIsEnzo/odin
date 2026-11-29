# Iteration 06A — CTA & enquiry copy consistency

## Goal
Make every public call to action and every booking-flow state describe the actual request-to-book process. A visitor submits an enquiry; this does not confirm a reservation or guarantee availability.

## Scope
Copy-only change across EN / RU / TH / ZH. No component behaviour, route, request payload, validation, API, database, idempotency, pricing, promotion, persistence or notification integration was changed.

## Surfaces aligned
- Shared navigation CTA used by desktop header, mobile navigation and mobile sticky booking bar.
- Experience-card CTA (preselects the chosen experience in the request form).
- Package CTA (preselects the chosen package in the request form).
- Restaurant CTA, final CTA and footer request link.
- Homepage request note.
- Booking page metadata title / introductory copy and active BookingFlow title / introduction.
- Request-received confirmation copy now explicitly says that the visit itself is not yet confirmed.

## Language rules
- Use request / enquiry wording for the action, not wording that implies an instant booking.
- Keep the distinction between a request being received and a visit being confirmed.
- Do not publish an expected response time or claim a delivery channel that has not been verified.
- Keep existing field labels, validation messages, request disclaimer and error behaviour intact unless required for this consistency pass.

## Verification notes
- Reviewed the live component call sites: Header, MobileNav, MobileBookBar, Hero, Experiences, Packages, Restaurant, FinalCta, Footer, BookingFlow and RequestReceived.
- The booking flow order and request contracts remain unchanged. The current form still collects visit date/time and contact details before experience selection; Iteration 06B owns any sequence redesign.
- The request success screen is shown only when the API returns HTTP 201 with status `received` and a request id. The revised copy does not imply confirmation.
- No owner-specific response-time or channel promises were added.

## QA required
- Review all CTA labels and request/success/error copy in EN / RU / TH / ZH.
- Verify long Thai, Russian and Chinese labels at mobile widths.
- Verify all shared navigation CTAs still route to `/book`; experience/package CTAs preserve their query-string preselection.
- Submit a safe test request only in a test environment. Do not send a live enquiry to the business as part of visual QA.
