# Iteration 06B — Booking journey UX

## Decision

Keep the existing one-page request form followed by a dedicated Review step. The current V3 flow already has strong safeguards and meaningful interactions; replacing it with a multi-step wizard would add navigation and state complexity without evidence that it is needed.

## Change

Reorder the form into the visitor's natural decision sequence:

1. Choose experiences and packages.
2. Select preferred visit date and arrival time.
3. Enter contact details.
4. Add optional notes.
5. Review the complete request, edit if needed, then send.

The experience catalogue is now the first substantive section. Contact details are separated from visit timing and placed after the visitor has made their choices. The progress indicator now names the first stage “Choose your experiences”.

## Preserved behaviour

- V3 request payload, API route, schema, server validation and idempotency.
- Activity/package selection, query-string preselection, guest/capacity controls and approved duration rules.
- Pricing estimates, promotion snapshots and pending-price handling.
- One global visit date and preferred arrival time.
- Review/Edit state preservation, field errors, retry handling and request-received semantics.
- EN / TH / RU / ZH locale content and existing translation keys.

No backend, database, notification or production integration changes.

## QA

- Added a regression assertion for the visible section order.
- Existing BookingFlow tests continue to cover selection, capacity, validation, Review/Edit preservation, locale rendering, idempotency and receipt handling.
- Full test/typecheck/build and real-browser responsive QA must be recorded against the PR before merge. No real booking request should be sent.
