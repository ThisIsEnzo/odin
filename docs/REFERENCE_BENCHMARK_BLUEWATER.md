# Reference benchmark — Bluewater Yacht Rental Pattaya

Reference: https://www.yachtrentalpattaya.com/  
Research date: 30 November 2026.

## Pages reviewed

- Homepage: https://www.yachtrentalpattaya.com/
- Fleet catalogue: https://www.yachtrentalpattaya.com/fleet
- Yacht detail example: https://www.yachtrentalpattaya.com/fleet/utopia
- Booking request: https://www.yachtrentalpattaya.com/contact

The reference pages were inspected through their accessible page content. A direct browser-rendered screenshot comparison was not available during this implementation, so exact pixel measurements, hover behavior and mobile layout are not claimed as verified.

## Useful product and UX patterns

### Homepage

Bluewater leads with a clear private-charter proposition, a short explanatory line and two actions: explore the fleet or plan a day. It surfaces concrete scale and logistics early (fleet size, departure piers, group capacity), then moves into featured options, use cases, how-it-works, locations and a closing action.

### Catalogue

The fleet catalogue supports comparison through immediately useful facts and filters relevant to a large inventory. Its card anatomy is effective:

- category/context;
- offer name;
- starting price;
- capacity and practical facts;
- one clear next action.

The exact filters are specific to a catalogue with many yachts and should not be copied for a four-activity farm.

### Detail page

The Utopia detail page combines a clear title, length/capacity/layout/departure facts, descriptive content, differentiators and a request action. The general pattern — overview, at-a-glance facts, useful details and one next step — translates well to an individual experience page.

### Booking request

The contact page asks for date, duration, guest count, departure pier and occasion, with an optional message. It makes the information expected from the visitor obvious. Its response-time and deposit promises are business-specific and are not transferable to ON GROUND.

## Adapted for ON GROUND

- Homepage CTA hierarchy: request a visit or explore experiences.
- A standalone experience catalogue with a small, focused set of activities.
- Individual experience detail routes with only canonical, approved facts.
- Card anatomy: image, name, description, confirmed duration/price or explicit pending state, and a request action.
- A three-step explanation of the request process.
- A concise facts strip in the Hero for existing distance and activity-count data.
- Clear linkage from every offer to a preselected request.
- A distinct desktop and mobile composition, not a compressed desktop grid.

## Intentionally not copied

- Bluewater's logo, colors, typography, imagery, text or recognizable composition.
- Yacht/fleet-specific filters, departure-pier selectors, island itineraries and onboard equipment.
- Guest ratings, trip counts, 24/7 concierge, response-within-an-hour promises, deposit policies or instant booking claims.
- Any Bluewater prices, capacities, operational facts or commercial claims.

## Data integrity

All ON GROUND values continue to come from canonical data and existing helpers. `offerPrice()` governs whether an amount can be shown; `confirmedHours()` gates operating hours. Mock address/contact data, illustrative package pricing and unverified menu/review content must not appear as verified facts.

Owner confirmations are intentionally deferred to the final pre-deployment stage 06H.
