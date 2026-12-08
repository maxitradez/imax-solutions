# iMax Solutions website

Responsive static company website for iMax Solutions.

**Tagline:** Your Business. Our Digital Solutions.

## Brand
- Deep navy: `#101E35`
- Electric blue: `#1768D5`
- Cloud white: `#F5F8FC`

## Files
- `index.html` — page content and structure
- `styles.css` — responsive styling
- `script.js` — mobile navigation and enquiry form
- `assets/` — SVG mark and favicon

## Before launch
1. Replace `assets/imax-mark.svg` with the exact approved original logo artwork. The current SVG is a temporary brand mark, not the uploaded original logo.
2. Add the official iMax WhatsApp number in `script.js` (digits only, including country code).
3. Confirm public project descriptions and add project links if desired.
4. Add official business email and phone details.
5. Test on mobile and desktop.

## Deploy to Cloudflare Pages
1. Open Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Select the public `maxitradez/imax-solutions` repository.
3. Framework preset: **None**.
4. Build command: leave blank.
5. Build output directory: `/` (repository root).
6. Deploy. Cloudflare will provide a `*.pages.dev` address.

This is a static website and does not require a build command or database for the initial release.