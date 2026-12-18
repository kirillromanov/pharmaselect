# Pharmaselect

English front-end demo for the Pharmaselect corporate website. The app shell, style guide, home page, product catalogue, product pages, company pages, and news are in place. Medical copy in this demo is placeholder text.

## Run on port 3200

Dev and production both use port 3200. Ports 3000 and 3100 are left for other apps.

```bash
npm ci
npm run dev
```

Open [http://localhost:3200](http://localhost:3200). The style guide is at [http://localhost:3200/styleguide](http://localhost:3200/styleguide).

Production:

```bash
npm run build
npm run start -- -p 3200
```

`npm start` already passes `-p 3200`. The extra flag keeps the port explicit.

```bash
npm run check:tokens
npm run lint
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` when you need a public site URL, the preview stub, or an analytics id.

## Project structure

| Path | What it is |
| --- | --- |
| `src/app/` | Routes, the locale layout, sitemap, robots, and the Open Graph image. |
| `src/components/` | Header, footer, home, catalogue, product views, and shared UI. |
| `src/lib/` | Content access, product types, tokens, consent, and the analytics hook. |
| `src/i18n/` | Locale routing. English URLs are unprefixed. |
| `content/products/` | One JSON file per product. |
| `content/news/` | One JSON file per news note. |
| `messages/en.json` | UI strings. |
| `public/` | Icon, placeholder leaflet, and placeholder SmPC. |
| `docs/OPEN_QUESTIONS.md` | Decisions still needed before a public site. |

Pages do not read JSON themselves. They call `src/lib/cms.ts`.

## Routes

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

Area art is original SVG in that palette. It is not a photograph, an anatomical drawing, or a picture of a medicine.

## Language

UI strings are in `messages/en.json`. English URLs are unprefixed. To add a language later:

1. Add its code to `locales` in `src/i18n/routing.ts` and set its text direction.
2. Add `messages/<code>.json` with the same keys as `messages/en.json`.
3. Register that file in `src/i18n/request.ts`.

`localeDetection` is off, so a new language is not chosen from the browser language until that is turned on deliberately.

## Content model

`src/lib/cms.ts` is the only content reader. It loads `/content/products/*.json` and `/content/news/*.json`. The demo ships six products, two in each therapeutic area, and three news notes. Clinical strings, and news title, summary, date, and body, must start with `[Placeholder:`. `getProducts` and `getNews` reject a file that breaks that rule.

A product file matches `Product` in `src/lib/types/product.ts`:

| Field | Role |
| --- | --- |
| `name`, `slug` | Display name and URL. |
| `activeIngredient`, `atc`, `category` | Identity. Placeholder text in this demo. |
| `form`, `route`, `strengths`, `packSizes` | Presentation. `strengths` and `packSizes` are arrays. |
| `therapeuticArea` | `ophthalmology`, `rheumatology`, or `neurology`. |
| `indications`, `posology`, `contraindications`, `warnings`, `excipients` | Clinical text. Must stay placeholder until a content owner supplies it. |
| `shelfLifeMonths` | Number or `null`. A number is treated as a medical claim and keeps Product JSON-LD off. |
| `storage`, `retestPeriod`, `approvalType` | Handling and regulatory wording. Placeholder text. |
| `markets` | `{ country, status, validUntil }`. `status` must be a placeholder. `validUntil` is a date string or `null`. |
| `patient.summary`, `patient.howToTake`, `patient.safety` | Plain-language patient copy. |
| `patient.faq` | `{ question, answer }`. |
| `patient.leaflet` | A same-site path under `/documents/`, or `null`. |
| `professional.mechanism` | Mechanism text. |
| `professional.studies` | `{ title, summary, citation, doi }`. No results are written in the demo. |
| `professional.references` | `{ title, citation, doi }`. |
| `professional.documents` | `{ title, href, kind }`. `kind` is `smpc` for the summary of product characteristics. |
| `professional.medInfoContact` | Medical information contact. Placeholder text. |
| `revisionDate`, `version` | Review date (`YYYY-MM-DD`) and a version label. |

A news file matches `NewsArticle` in `src/lib/types/news.ts`: `slug`, `dateLabel`, `title`, `summary`, and `body` (an array of paragraphs). Those strings must start with `[Placeholder:`.

A dismissible "Demo content" ribbon replaces the old catalogue sentences about fictional products. Dismissing it hides the ribbon for that browser tab.

Pages call these async functions and do not read the JSON themselves:

- `getProducts(locale?)` returns every product, sorted by name.
- `getProduct(slug, locale?)` returns one product, or `null`.
- `getAreas(locale?)` returns ophthalmology, rheumatology, and neurology with a product count.
- `getNews(locale?)` returns every news note, sorted by slug.
- `getNewsArticle(slug, locale?)` returns one note, or `null`.

`getProducts` and `getNews` are cached with `use cache` and `cacheLife("hours")`. `getProduct`, `getAreas`, and `getNewsArticle` call them.

## Connecting WordPress (headless)

Keep page components on `getProducts`, `getProduct`, `getAreas`, `getNews`, and `getNewsArticle`. Replace the file reads inside `src/lib/cms.ts` with WPGraphQL. Do not call WordPress from a page.

### Custom post types and ACF

Register two custom post types and expose them with WPGraphQL. Attach one ACF field group to each. Field names below are the ACF names. GraphQL names follow the field group. The examples use a group called `productDetails` and a group called `newsDetails`.

**CPT `product`** (GraphQL single `product`, plural `products`), ACF group `productDetails`:

| `Product` field | ACF name | ACF type |
| --- | --- | --- |
| `name` | post title | title |
| `slug` | post name | slug |
| `activeIngredient` | `activeIngredient` | text |
| `atc` | `atc` | text |
| `category` | `category` | text |
| `form` | `form` | text |
| `route` | `route` | text |
| `strengths` | `strengths` | repeater of text `value` |
| `packSizes` | `packSizes` | repeater of text `value` |
| `therapeuticArea` | `therapeuticArea` | select: `ophthalmology`, `rheumatology`, `neurology` |
| `indications` | `indications` | textarea |
| `posology` | `posology` | textarea |
| `contraindications` | `contraindications` | textarea |
| `warnings` | `warnings` | textarea |
| `excipients` | `excipients` | textarea |
| `shelfLifeMonths` | `shelfLifeMonths` | number, optional |
| `storage` | `storage` | text |
| `retestPeriod` | `retestPeriod` | text |
| `approvalType` | `approvalType` | text |
| `markets` | `markets` | repeater: `country` text, `status` text, `validUntil` date (optional) |
| `patient.summary` | group `patient` / `summary` | textarea |
| `patient.howToTake` | `howToTake` | textarea |
| `patient.safety` | `safety` | textarea |
| `patient.faq` | `faq` | repeater: `question`, `answer` |
| `patient.leaflet` | `leaflet` | url or file, or empty |
| `professional.mechanism` | group `professional` / `mechanism` | textarea |
| `professional.studies` | `studies` | repeater: `title`, `summary`, `citation`, `doi` |
| `professional.references` | `references` | repeater: `title`, `citation`, `doi` |
| `professional.documents` | `documents` | repeater: `title`, `href`, `kind` |
| `professional.medInfoContact` | `medInfoContact` | text |
| `revisionDate` | `revisionDate` | date (`YYYY-MM-DD`) |
| `version` | `version` | text |

**CPT `news`** (GraphQL single `newsArticle`, plural `newsArticles`), ACF group `newsDetails`:

| `NewsArticle` field | ACF name | ACF type |
| --- | --- | --- |
| `slug` | post name | slug |
| `dateLabel` | `dateLabel` | text |
| `title` | post title | title |
| `summary` | `summary` | textarea |
| `body` | `body` | repeater of textarea `paragraph` |

Clinical strings still have to start with `[Placeholder:` until real copy is approved. Keep `assertProduct` and `assertNews` after the GraphQL response is mapped onto those types.

### WPGraphQL examples

Set `WORDPRESS_GRAPHQL_URL` to the WPGraphQL endpoint, usually `https://cms.example.com/graphql`.

Products:

```graphql
query Products {
  products(first: 100) {
    nodes {
      slug
      title
      productDetails {
        activeIngredient
        atc
        category
        form
        route
        strengths { value }
        packSizes { value }
        therapeuticArea
        indications
        posology
        contraindications
        warnings
        excipients
        shelfLifeMonths
        storage
        retestPeriod
        approvalType
        markets { country status validUntil }
        patient {
          summary
          howToTake
          safety
          faq { question answer }
          leaflet
        }
        professional {
          mechanism
          studies { title summary citation doi }
          references { title citation doi }
          documents { title href kind }
          medInfoContact
        }
        revisionDate
        version
      }
    }
  }
}
```

One product, for a later single-item cache:

```graphql
query Product($slug: ID!) {
  product(id: $slug, idType: SLUG) {
    slug
    title
    productDetails {
      activeIngredient
      therapeuticArea
      form
    }
  }
}
```

News:

```graphql
query NewsNotes {
  newsArticles(first: 50) {
    nodes {
      slug
      title
      newsDetails {
        dateLabel
        summary
        body { paragraph }
      }
    }
  }
}
```

Map each node to `Product` or `NewsArticle` before the existing asserts. Flatten repeaters (`strengths { value }` becomes `string[]`). Use `null` for an empty leaflet, DOI, shelf life, or `validUntil`.

### Swap `lib/cms.ts` to GraphQL

Replace the file-reading body of `getProducts` and keep the cache around the call. `getProduct` and `getAreas` can stay derived from `getProducts` until a single-product query needs its own cached function. Do the same for `getNews`.

```ts
export async function getProducts(locale: string = routing.defaultLocale) {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const endpoint = process.env.WORDPRESS_GRAPHQL_URL;
  if (!endpoint) {
    throw new Error("WORDPRESS_GRAPHQL_URL is not set.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: PRODUCTS_QUERY }),
  });

  if (!response.ok) {
    throw new Error(`WordPress GraphQL responded ${response.status}.`);
  }

  const payload: unknown = await response.json();
  const products = mapProducts(payload);

  for (const product of products) {
    assertProduct(product, product.slug);
  }

  return products.sort((a, b) => a.name.localeCompare(b.name, locale));
}
```

`assertProduct` is not exported today. Export it, or map and then call the same checks from inside `cms.ts`. Page files stay unchanged.

For draft preview, read `draftMode()` from `next/headers` inside that function. When draft mode is on, send WordPress the preview header or use the preview endpoint your CMS provides, and do not serve the cached published query. The file reader ignores draft mode because the JSON files have no draft copy.

### Preview and revalidation

`/api/preview` returns 501 until `PREVIEW_SECRET` is set. With the secret set, `/api/preview?secret=...&path=/products/demolume` turns on Next.js draft mode and redirects to a same-site path. `/api/exit-preview` turns it off. `src/lib/preview.ts` rejects off-site paths.

A WordPress publish can revalidate by calling a route that checks a shared secret and then runs `revalidateTag("products")` or `revalidateTag("news")`. Add `cacheTag` in the same change as that route. Until then, `cacheLife("hours")` is the only expiry. `revalidatePath` is the alternative when a tag is not set: call it for `/`, `/products`, the product paths, and `/news`.

Do not put the preview secret or the revalidation secret in a `NEXT_PUBLIC_` variable.

### Environment variables

| Variable | Required | Role |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical origin for metadata, the sitemap, and JSON-LD. Defaults to `http://localhost:3200`. |
| `PREVIEW_SECRET` | No | Enables `/api/preview`. Leave unset until a CMS can call it. |
| `NEXT_PUBLIC_ANALYTICS_ID` | No | Placeholder measurement id. When unset, no analytics script is added. When set, the script is added only after the visitor chooses Accept. |
| `WORDPRESS_GRAPHQL_URL` | No | WPGraphQL endpoint. Unused until `src/lib/cms.ts` is swapped. |
| `WORDPRESS_REVALIDATE_SECRET` | No | Shared secret for a future publish webhook. Not read yet. |

## Cookies and analytics

The banner offers **Essential only** and **Accept**. The choice is stored in `localStorage` under `pharmaselect.cookie-choice`. The footer **Cookie settings** control opens the banner again.

`src/lib/analytics.ts` is a provider-agnostic hook. It does not name a vendor. `useAnalytics` inserts a script only when the stored choice is Accept and `NEXT_PUBLIC_ANALYTICS_ID` is set. Essential only removes that script. The initial HTML never includes it. `analyticsEndpoint` returns `null`, so the hook does not request a third party. Replace that function when a provider is chosen.

## Findability and access

Each public page sets a title, description, canonical URL, and Open Graph fields. `src/app/opengraph-image.tsx` draws the default share image in the brand palette. `/sitemap.xml` lists static paths, area pages, product pages, and news notes. `/robots.txt` points at the sitemap. The skip link, visible focus, and the reduced-motion rule live in the locale layout and `src/app/globals.css`. Hover and scroll-reveal run only when the visitor has not asked for reduced motion. `npm run check:tokens` checks the contrast pairs used for text.

The professional gate flag lives in `src/lib/config.ts` as `hcpGateEnabledByCountry`. `defaultMarketCountry` is the country this demo uses. When that country's flag is `true`, the professional page shows the gate and does not render the dossier. Confirming the gate sets an HttpOnly cookie and the server then renders the dossier. A request without that cookie does not include the dossier in the HTML. A country set to `false`, or missing from the map, skips the gate. `src/lib/compliance.ts` re-exports the flag.

Clinical evidence rows use a decorative rule with no fill and no value, so the mark cannot be read as a study result.

The product hub adds Product JSON-LD only when the record has no medical claims. The script carries the product name, URL, and brand. Placeholder clinical text is not copied into it. A clinical string that is not a placeholder skips the script.
