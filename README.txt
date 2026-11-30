SUMA CORETECH ENGINEERING, Belagavi — website (UI only)
=======================================================

Open index.html in Chrome, Edge or Firefox. Nothing to install and no
internet needed: the font, the drawings and the scripts are all in this
folder.

Live at: https://eotcrane.github.io/suma-coretech-website/

Folder
------
index.html            Home (Belagavi landing page: bay drawing, products, areas, FAQ)
about.html            About: Suma Coretech Engineering, the manufacturer we represent, map
spm-machines.html     Our special purpose machines, 3 items, order process, FAQ
cranes-hoists.html    Product families index: five hubs with their types
eot-cranes-belagavi.html             Hub: single girder, double girder, underslung
goliath-gantry-cranes-belagavi.html  Hub: goliath, semi-goliath, cantilever goliath
jib-cranes-belagavi.html             Hub: pillar jib, wall jib, wall travelling crane
hoists-belagavi.html                 Hub: wire rope hoist, chain hoist, chain pulley block
crane-components-belagavi.html       Hub: crane kit, trolley, winch, transfer trolley, lifting beam
areas.html            Areas we serve: Belagavi industrial areas, North Karnataka, Kolhapur, Goa
service.html          Installation, load testing, AMC comparison, breakdown, spares, FAQ
contact.html          Enquiry form (checks fields, shows a confirmation; does not send yet), map
404.html              Not-found page
sitemap.xml           Submit in Google Search Console
robots.txt            Allows all crawlers, points to the sitemap

Local SEO built in
------------------
- Titles, H1s and descriptions target "crane / hoist / EOT crane / SPM in Belagavi"
  and the Udyambag, Machhe, Honaga and nearby searches.
- LocalBusiness schema (JSON-LD) on every page with Belagavi address region,
  opening hours, service areas and the product catalogue; FAQPage schema on
  Home, Service, SPM and every hub; Product schema for every crane type and
  SPM; BreadcrumbList on every page.
- Canonical URLs, Open Graph share image (images/og-image.png), geo meta tags.
- One "Authorised dealer: LOADMATE Industries" credit in the footer; the
  manufacturer is otherwise referred to as "our OEM partner".
- Hub pages: capacity, span and lift figures are typical ranges matched to the
  earlier catalogue cards. Check them against the manufacturer's catalogue.

Three things that will actually make it rank in Belagavi
---------------------------------------------------------
1. Own domain pointed at this site (a github.io address will not rank for
   local terms). Then replace "https://eotcrane.github.io/suma-coretech-website/"
   in every file in one find-and-replace.
2. Google Business Profile for Suma Coretech Engineering at the Belagavi works,
   categories "Crane dealer" and "Machine shop" / "Machinery manufacturer", with
   the same phone number as the site and reviews from local customers.
3. Google Search Console: verify the domain and submit sitemap.xml.
css/style.css         All styles. Colours and type are at the top of the file.
js/main.js            Menu, hero replay, product filter, form checks
fonts/                Inter variable font (SIL Open Font Licence, see LICENSE-Inter.txt)
images/hero-bay.svg   The bay drawing (also embedded in index.html)
images/products/      14 LOADMATE product line drawings (SVG)
images/spm/           3 SPM machine drawings (SVG)
images/favicon.svg    Browser tab icon

Replace before going live
-------------------------
Search all .html files for these and replace with the real details:
  +91 XXXXX XXXXX           phone (also tel:+910000000000 in the links)
  wa.me/910000000000        WhatsApp number: replace 910000000000 with 91 + the 10-digit mobile
                            (used by every Enquire card, the floating button and the service page)
  info@yourdomain.in        general email
  sales@yourdomain.in       sales email
  service@yourdomain.in     service email
  Office address line 1/2   office address, pincode 590 0XX (footer + contact page)
  29XXXXXXXXXXXXX           GSTIN
  "Add the year", "Add the firm's history", "Add the works address",
  "Add directions"           on about.html / contact.html

Logo: the header and footer use an "SC" square mark and the wordmark
"SUMA CORETECH" in text.
If the dealer has a logo, put it in images/ and replace the
<span class="brand__name"> in each page header (and the footer brand name).

Content to confirm
------------------
- Capacity, span and lift ranges on cranes-hoists.html are the standard
  LOADMATE ranges as drafted. Check them against the current LOADMATE catalogue.
- SPM specifications on spm-machines.html are generic. Fill them from the
  real machine data (the IndiaMART listing, indiamart.com/suma-coretech-engineering).
- Towns and distances on the about.html map: edit to the agreed territory.
- AMC terms on service.html are indicative; set the real visit counts and
  attendance targets.
- LOADMATE facts used: est. 1991, 35+ years, exports to 30+ countries,
  ISO 9001:2015, ISO 45001:2018, ZED Gold (2025), CE (Machinery Directive
  2006/42/EC, 2026), customers Tata Steel, AM/NS India, JSW, L&T.

Before publishing
-----------------
1. Connect the enquiry form to an email service, CRM or backend
   (js/main.js, section 6, the line marked "UI only").
2. Photos of real installations can be added next to the line drawings
   (images/ folder) — the product cards accept any image in the figure slot.

How the Enquire buttons work
----------------------------
Every product card has "Enquire now" (opens contact.html with the product
name and category already filled into the form) and "WhatsApp" (opens a
WhatsApp chat with the product name typed in). The AMC cards do the same.

Colours and type (css/style.css, top of file)
----------------------------------------------
One colour only: LOADMATE blue #115C88 (buttons, links, top bar, table
header, hooks and loads in the drawings). Everything else is white, grey
(#F5F7FA panels, #DDE3EA borders) and dark grey text (#1F2A37). Footer is
#1B2733. To change the colour, edit --blue and --blue-dark at the top of
css/style.css.
Type: Inter, self-hosted, for all text.
Motion: only the crane lift on the home page (runs once on load; off under
"reduce motion" in the OS). Everything else is static.

Map: the box on contact.html marked "Google Maps embed goes here" takes the
iframe from Google Maps (Share > Embed a map).

Hosting
-------
The site is a static folder, so it runs on GitHub Pages as-is. The .nojekyll
file stops GitHub from processing the folder; keep it. To update the live
site, change the files and push to the main branch; Pages rebuilds in about
a minute.
