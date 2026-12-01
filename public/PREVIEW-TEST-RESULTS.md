# Preview validation notes

## Currency switcher

- Added the selector to each of the 23 copied Amanpulo routes; the browser preview served all 23 routes with the loader present.
- The selector defaults to USD, remembers a choice in browser local storage, excludes NGN, and offers the other currency codes returned by the daily USD-based rate feed that the browser supports. Rates come from `https://open.er-api.com/v6/latest/USD`.
- In the local preview, changed the Getting Here page fares USD → PHP → USD. The displayed values changed (for example, USD 690 → PHP 43,991 at the fetched rate) and the Reserve link’s `currency` parameter followed each choice.
- On Exclusive Offers, changed the $200 resort credit USD → EUR → USD (EUR 183 at the fetched rate); its Check availability link’s `currency` parameter also followed the selector.
- The rate response used during this check reported `Sun, 29 Nov 2026 00:02:31 +0000`; rates are refreshed daily and displayed conversions are estimates. Aman may apply its own rates and may support fewer booking currencies than the selector.
- `node --check` passed for `amanpulo-currency.js`.

## Route and link audit

- Local static-server requests: all 23 included page routes returned HTTP 200; `/amanpulo-currency.js` also returned HTTP 200.
- Parsed links across the copied pages and checked 280 unique Aman-hosted HTML/page destinations (excluding media/static assets, booking-flow requests, search/API endpoints, telephone/email links, and same-page fragments): all returned HTTP 200.
- A representative Gallery link was clicked in the preview and opened `https://www.aman.com/resorts/amanpulo/gallery`. This confirms that the preserved relative Aman links resolve to the live Aman website, not to the corresponding local snapshots.
- The 18 off-domain web links were not requested in the audit. They include map providers, social networks, the Philippine immigration information page, Aman at Sea, Janu and ATMA. `mailto:`, `tel:` and map/API links were not submitted or opened.
- Reservation URLs were not submitted. The prior safe Reserve click opened Aman’s live booking flow; the new selector updates the currency query parameter without submitting a booking.

## Controls and limitations

- The copied pages contain menu/search controls, carousels, map controls, accordion triggers, search/filter forms and a contact form. A form inventory found 28 forms across the pages; no form was submitted (including the contact form’s POST action).
- In this preview session, real and synthetic clicks on the main-menu button, search toggle and a Getting Here accordion did not visibly change panel state. The original Aman JS references are still present and loaded, but these interactions were not verified as working in the local snapshot. Cookie consent was not accepted or altered for testing.
- Carousel arrows, map zoom, individual form controls, off-site links and every repeated button instance were not individually clicked. Most buttons are state controls rather than navigation links; destination-bearing anchors were included in the link audit above.

## External references

- Original site: `https://www.aman.com/resorts/amanpulo`
- Daily USD exchange-rate feed: `https://open.er-api.com/v6/latest/USD`
- Off-domain destinations observed: `https://www.openstreetmap.org/copyright`, `https://apps.mapbox.com/feedback/`, `https://dfa.gov.ph/list-of-countries-for-21-day-visa`, `https://g.page/amanpulo?share`, `https://twitter.com/Amanresorts`, `https://uk.pinterest.com/amanresorts/`, `https://wa.me/94777743500`, `https://weibo.com/amanjunkie`, `https://www.amanatsea.com`, `https://www.atma.com`, `https://www.atma.com/`, `https://www.facebook.com/amandestinations`, `https://www.instagram.com/aman/`, `https://www.janu.com/`, `https://www.mapbox.com/about/maps`, `https://www.tiktok.com/@amanresorts`, `https://www.youtube.com/c/AmanResortsHotelsResidences/`, and `https://xhslink.com/m/9mNUfs9I5cP`.
