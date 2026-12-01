# Amanpulo source-preserving page package

This package contains the source HTML snapshots for the 23 public Amanpulo resort routes requested. The source page markup, Aman CSS/JavaScript references, cookie UI, navigation links and reservation links are preserved. A small local currency switcher has been added to the top bar on all 23 copied routes. The blocked hero video frame is replaced with a bundled Amanpulo still image so the hero area is not blank. A `<base>` element points root-relative resources and navigation at `https://www.aman.com/`.

## Use

Open `index.html` or serve this folder over HTTP. Internet access is required. Navigation and booking continue on Aman’s live website; its own services supply styles, scripts, imagery, map, video, cookies and availability. The added currency selector converts visible USD price text using the daily USD exchange-rate feed at open.er-api.com, stores the selected currency in the browser and updates the currency parameter on Aman reservation links. NGN is intentionally excluded; USD is the default. Converted values are estimates, and Aman’s booking provider may support or display a narrower set of currencies and apply its own rates. Internet access is required for current rates. This is not an offline or self-contained clone and does not contain Aman’s backend.

## Included routes

Amanpulo overview, gallery, getting here, accommodation, casitas, villas, festive, experiences, what’s on, scuba diving, kite & surf centre, dining, Lagoon Club, Beach Club, Picnic Grove, Clubhouse, destination dining, wellness, celebrations, weddings, exclusive offers, Extend Your Stay and Contact Us.

Aman retains ownership of its website, brand and content. Use only with appropriate permission.
