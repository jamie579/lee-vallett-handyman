# leevalletthandyman.co.uk

Plain static site on GitHub Pages. No build step: edit the HTML and push.

## Layout

| Path | Page |
|---|---|
| `index.html` | Home |
| `gardening-sheffield/` | Gardening |
| `garden-maintenance-sheffield/` | Regular garden visits |
| `flat-pack-assembly-sheffield/` | Flat-pack assembly |
| `handyman-sheffield/` | Handyman jobs |
| `reviews/` | Reviews, copied word for word from MyBuilder |
| `privacy/` | Privacy notice |
| `thanks/` | Shown after the enquiry form is sent (not indexed) |
| `404.html` | Page not found |
| `assets/site.css`, `assets/site.js` | Shared styles and script |
| `assets/fonts/` | Self-hosted fonts (no Google Fonts request) |
| `assets/og/` | 1200x630 Facebook/WhatsApp share images |
| `assets/logo/` | Badge and horizontal logos (SVG) |
| `favicon.svg`, `favicon.png`, `apple-touch-icon.png`, `logo.png` | Icons made from the logo |

The top bar, footer, contact block, enquiry form and phone call bar are repeated in every page.
If you change one, change it everywhere (search for the same text across the folder).

Each page has its own `<title>`, meta description, canonical, share image and JSON-LD.
The business details in the JSON-LD (name, phone, hours, area) must match Google Business Profile exactly.

## Business details used everywhere

- Name: Lee Vallett Handyman and Gardens (the JSON-LD also lists the old "…and Gardening" as an alternate name)
- Phone: 07946 408165 (+447946408165)
- Email: leevalletthandyman@gmail.com
- Hours: every day, 8am to 8pm
- Colours: navy #052637, green #255F2D, cream #FCF4E5 (from the logo)
- Area: Sheffield and South Yorkshire
- Insurance: £2 million public liability

## To do

- **Photo of Lee:** save as `assets/img/lee.jpg` (about 800px wide), then follow the comment in `index.html` under "Hi, I'm Lee".
- **Job photos:** WebP or JPEG, about 1200px wide, under 200 KB, GPS data removed, descriptive `alt` text.
- **Visitor counting:** create a GoatCounter site, then set `GOATCOUNTER_CODE` in `assets/site.js`.
- **Green waste removal:** add back to the gardening lists only once Lee is registered as a waste carrier.
- **Sitemap:** add any new page to `sitemap.xml` and update `lastmod`.
