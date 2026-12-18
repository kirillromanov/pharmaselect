# Pharmaselect

English front-end demo for the Pharmaselect corporate website. The app shell, style guide, and home page are in place. Later phases add the catalogue and product pages. Medical copy in this demo is placeholder text.

## Run

```bash
npm install
npm run dev -- -p 3100
```

Open [http://localhost:3100](http://localhost:3100). The style guide is at [http://localhost:3100/styleguide](http://localhost:3100/styleguide).

```bash
npm run check:tokens
npm run lint
npm run build
npm start -- -p 3100
```

Copy `.env.example` to `.env.local` when you need a public site URL or the preview stub.

## Routes in this phase

| Path | What it is |
| --- | --- |
| `/` | Home page: hero, audience cards, company figures, therapeutic focus, featured-product placeholders, a partner call to action, and a news teaser. |
| `/styleguide` | Color, type, buttons, chips, and tokens. |
| `/about`, `/products`, `/therapeutic-areas`, `/partners`, `/quality-regulatory`, `/news`, `/careers`, `/contact` | Layout shells for later phases. |
| `/privacy`, `/imprint`, `/disclaimer` | Legal shells. The copy is not a real policy. |

Planned routes that are not built yet: `/therapeutic-areas/[area]`, `/products/[slug]`, `/products/[slug]/patient`, and `/products/[slug]/professional`.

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

`src/lib/cms.ts` is the only content reader. It loads `/content/products/*.json` when those files exist. This phase ships no product records. Clinical strings in those files must start with `[Placeholder:`.

To connect headless WordPress later:

1. Model the same fields as `Product` in `src/lib/types/product.ts` with custom post types, ACF, and WPGraphQL.
2. Replace the file reads inside `getProducts` and `getProductBySlug` with GraphQL calls.
3. Leave page components on those functions so they do not talk to WordPress directly.
4. Wrap the reader in `use cache` and `cacheLife("hours")` when a page starts rendering it.

The professional gate flag lives in `src/lib/compliance.ts` as `hcpGateEnabledByCountry`. It is empty in this phase.

## Preview stub

`/api/preview` returns 501 until `PREVIEW_SECRET` is set. With the secret set, `/api/preview?secret=...&path=/styleguide` turns on Next.js draft mode and redirects to a same-site path. `/api/exit-preview` turns it off. No CMS is connected yet.
