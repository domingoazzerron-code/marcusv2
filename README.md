# Marcus Wedding Studio

Static marketing site for [marcusweddingstudio.com](https://marcusweddingstudio.com/) — outsourced wedding video editing for videographers and studios, based in Manila.

No build step is required. Push to `main` to deploy on static hosting (e.g., GitHub Pages / Cloudflare Pages).

## Pages

- `index.html` — Home page (hero, recent work, reviews, workflow, team, FAQ)
- `portfolio.html` — Full film portfolio (driven by `js/films.js`)
- `pricing.html` — Interactive package estimator (saves draft selection to `localStorage`)
- `tools.html` — Editing and delivery workflow tools
- `contact.html` — Brief inquiry form (Formspree + private inquiry log Worker)
- `project-details.html` — Post-brief project intake form (`noindex`)
- `guides.html` + 3 article pages — Wedding editing cost, outsourcing, and footage prep guides
- `privacy.html`, `terms.html` — Legal notices
- `404.html` — Custom not-found page
- `admin.html` — Private inquiry, pipeline, calendar, and invoice dashboard (`noindex`, password-gated via Worker)
- `collab.html` — Studio collaboration logos page (currently parked / `noindex`)

## Configuration & external services

All runtime settings live in `js/config.js`:

- **Form backend:** Formspree (`CFG.formEndpoint`)
- **Inquiry log & admin backend:** Cloudflare Worker (`CFG.inquiryEndpoint`)
- **Studio AI assistant:** Cloudflare Workers AI endpoint (`CFG.aiEndpoint`)
- **Analytics:** Umami Cloud (`CFG.umamiId`)
- **Optional:** Tawk.to (`CFG.tawk`), booking link (`CFG.booking`), WhatsApp (`CFG.whatsapp`)

## Maintenance notes

- **Cache busting:** Shared CSS and JS files use `?v=YYYYMMDDx` query strings in the HTML `<link>` / `<script>` tags. When editing a shared asset, bump its `?v=` across every HTML page that references it.
- **Privacy dialog:** Keep the `<dialog id="pv">` summary in sync across the main pages whenever data handling changes in `privacy.html`.
- **Portfolio updates:** Edit `SITE_HERO`, `SITE_FILMS`, and `SITE_RECENT` in `js/films.js`.