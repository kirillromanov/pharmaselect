# Pharmaselect

English front-end demo for the Pharmaselect corporate website. The app shell, style guide, home page, product catalogue, and product pages are in place. Medical copy in this demo is placeholder text.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3200](http://localhost:3200). The style guide is at [http://localhost:3200/styleguide](http://localhost:3200/styleguide). Dev and start both use port 3200. Ports 3000 and 3100 are left for other apps.

```bash
npm run check:tokens
npm run lint
npm run typecheck
npm run build
npm start
```

Copy `.env.example` to `.env.local` when you need a public site URL or the preview stub.

## Routes in this phase

| Path | What it is |
| --- | --- |
| `/` | Home page. Featured products are read from the content layer. |
| `/styleguide` | Color, type, buttons, chips, and tokens. |
| `/products` | Catalogue with search and filters. Query parameters: `q`, `area`, `form`, `country`. |
| `/products/[slug]` | Product hub. Passport, breadcrumbs, and a Patient / Professional switch. |
| `/products/[slug]/patient` | Plain-language patient page. No study data. |
| `/products/[slug]/professional` | Professional dossier. A per-country flag can show a healthcare professional gate first. |
| `/therapeutic-areas` | Ophthalmology, rheumatology, and neurology. |
| `/therapeutic-areas/[area]` | Products in one area. |
| `/about` | Company page: who, where, therapeutic focus, and what is not stated. |
| `/partners` | Partnership page and an enquiry form. Validation and the success state stay in the browser. Nothing is sent. |
| `/quality-regulatory` | Quality, pharmacovigilance, regulatory, and document sections. No registrations are listed. |
| `/news`, `/news/[slug]` | News list and a note. Copy is placeholder text from `/content/news`. |
| `/careers` | How to ask about a role, and placeholder openings. |
| `/contact` | Office and contact routes. Addresses are placeholders. |
| `/privacy`, `/imprint`, `/disclaimer` | Legal page structure. The copy is not a real policy. |

Unknown product slugs use the not-found page. Catalogue cards, area pages, and the home featured products link to the hub, the patient page, and the professional page.

## Design tokens

Brand colors live in `src/lib/tokens.ts` and are applied in `tailwind.config.ts` and `src/app/globals.css`. `npm run check:tokens` checks that the CSS still contains those colors and that the pairs used for text meet WCAG AA contrast.

- Navy `#15364A` — text and headers
- Teal `#087F8C` — primary action
- Aqua `#7FD6DC` — accent on dark
- Mint `#E3F2F2` — surfaces
- Cloud `#F5F8FA` — background
- Line `#DCE5EA` — hairlines
- Amber `#E58A00` — safety notes

Teal text is used on white. Aqua text is used on navy. Amber is a fill behind navy text, not amber text on white.

## Language

UI strings are in `messages/en.json`. English URLs are unprefixed. To add a language later:

1. Add its code to `locales` in `src/i18n/routing.ts` and set its text direction.
2. Add `messages/<code>.json` with the same keys as `messages/en.json`.
3. Register that file in `src/i18n/request.ts`.

`localeDetection` is off, so a new language is not chosen from the browser language until that is turned on deliberately.

## Content and WordPress

`src/lib/cms.ts` is the only content reader. It loads `/content/products/*.json` and `/content/news/*.json`. The demo ships six products, two in each therapeutic area, and three news notes. Clinical strings, and news title, summary, date, and body, must start with `[Placeholder:`. `getProducts` and `getNews` reject a file that breaks that rule.

A dismissible "Demo content" ribbon replaces the old catalogue sentences about fictional products. Dismissing it hides the ribbon for that browser tab.

Pages call these async functions and do not read the JSON themselves:

- `getProducts(locale?)` returns every product, sorted by name.
- `getProduct(slug, locale?)` returns one product, or `null`.
- `getAreas(locale?)` returns ophthalmology, rheumatology, and neurology with a product count.
- `getNews(locale?)` returns every news note, sorted by slug.
- `getNewsArticle(slug, locale?)` returns one note, or `null`.

`getProducts` and `getNews` are cached with `use cache` and `cacheLife("hours")`. `getProduct`, `getAreas`, and `getNewsArticle` call them.

## Findability and access

Each public page sets a title, description, canonical URL, and Open Graph fields. `/sitemap.xml` lists static paths, area pages, product pages, and news notes. `/robots.txt` points at the sitemap. The skip link, visible focus, and the reduced-motion rule live in the locale layout and `src/app/globals.css`. `npm run check:tokens` checks the contrast pairs used for text.

To connect headless WordPress later:

1. Model the same fields as `Product` in `src/lib/types/product.ts` with custom post types, ACF, and WPGraphQL.
2. Replace the file reads inside `getProducts` with GraphQL calls. Keep the cache around that call.
3. Leave page components on `getProducts`, `getProduct`, and `getAreas` so they do not talk to WordPress directly.

The professional gate flag lives in `src/lib/config.ts` as `hcpGateEnabledByCountry`. `defaultMarketCountry` is the country this demo uses. When that country's flag is `true`, the professional page shows the gate and does not render the dossier. Confirming the gate sets an HttpOnly cookie and the server then renders the dossier. A request without that cookie does not include the dossier in the HTML. A country set to `false`, or missing from the map, skips the gate. `src/lib/compliance.ts` re-exports the flag.

Clinical evidence rows use a decorative rule with no fill and no value, so the mark cannot be read as a study result.

The product hub adds Product JSON-LD only when the record has no medical claims. The script carries the product name, URL, and brand. Placeholder clinical text is not copied into it. A clinical string that is not a placeholder skips the script.

## Preview stub

`/api/preview` returns 501 until `PREVIEW_SECRET` is set. With the secret set, `/api/preview?secret=...&path=/styleguide` turns on Next.js draft mode and redirects to a same-site path. `/api/exit-preview` turns it off. No CMS is connected yet.
