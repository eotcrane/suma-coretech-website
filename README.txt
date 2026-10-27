SUMA CORETECH ENGINEERING, Belagavi — website (UI only)
=======================================================

Open index.html in Chrome, Edge or Firefox. Nothing to install and no
internet needed: the font, the drawings and the scripts are all in this
folder.

Folder
------
index.html            Home (bay drawing with a one-time lift animation, featured products)
about.html            About: Suma Coretech Engineering, LOADMATE, territory map
cranes-hoists.html    LOADMATE products, 14 items, with a Cranes / Hoists / Components filter
spm-machines.html     Our special purpose machines, 3 items, and the order process
service.html          Installation, load testing, AMC comparison, breakdown, spares
contact.html          Enquiry form (checks fields, shows a confirmation; does not send yet)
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
