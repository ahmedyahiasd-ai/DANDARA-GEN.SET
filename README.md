# Dandara Gen.set — صيانة المولدات / Generator Maintenance

Static website for **Dandara Gen.set**, a generator maintenance project in Sudan.
No framework, no build step — plain HTML, CSS and JavaScript. Deploy as-is on
Vercel (static) or any static host.

## Pages

| Page | Contents |
| --- | --- |
| `index.html` | Hero with WhatsApp + Call CTAs, trust strip, services preview, 3-step how-it-works, 6 common faults (each with a prefilled WhatsApp link), FAQ, CTA band |
| `services.html` | The 4 services in detail, each with its inclusions and a prefilled WhatsApp button |
| `buy-sell.html` | Buy-a-generator and sell-your-generator columns, steps, and exactly what info to send on WhatsApp |
| `about.html` | What the project is, logo meaning (gear = mechanics, lightning = power, two halves = mechanical + electrical), brand colours with hex codes, 6 maintenance tips |
| `contact.html` | Both phone numbers as large tappable cards + a service-request form that opens WhatsApp with a prefilled message (no backend, no email) |

## Files

- `style.css` — shared stylesheet (mobile-first, responsive)
- `main.js` — EN/AR toggle (Arabic default, RTL, persisted in `localStorage`), mobile menu, scroll reveal, WhatsApp link localisation, contact form
- `logo.svg` — vector logo: gear split in two halves (navy left, yellow→green gradient right) with a navy lightning bolt
- `favicon.svg` — simplified bolt/gear mark
- `sitemap.xml`, `robots.txt`, `vercel.json` — static hosting files

## Brand

- Navy `#0B3857` · Yellow `#CFC412` · Green `#7AAE26`
- Phones (WhatsApp & calls): **0118699098** (+249118699098), **0993747875** (+249993747875) and **0907922804** (+249907922804)

## Language

Arabic is the default (`lang="ar" dir="rtl"`). The 🌐 button switches to English
(`lang="en" dir="ltr"`) and the choice is remembered in `localStorage`. Every
translatable string uses `data-key` and has both `ar` and `en` entries in
`main.js`; if a key is missing, the existing page text is kept.

## Deliberately not included

- **No address / city** — none was provided. The site says to contact us to arrange a visit.
- **No prices** — cost depends on the fault and parts and is set after inspection (see FAQ).
- **No years of experience, brands, or email** — none were provided, so none are claimed.
- **No absolute domain** in canonical / Open Graph / sitemap URLs — add the real
  Vercel domain after deployment and update `sitemap.xml` `<loc>` entries and the
  `og:image` URL accordingly.

## Run locally

```bash
cd dandara-gen-set-site
python3 -m http.server 8000
# open http://localhost:8000/
```
