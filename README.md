# GeorgiaTutoringCenters.com

A directory of tutoring and learning centers across Georgia, built with Next.js 16
(App Router), TypeScript and no runtime CSS framework.

## Requirements

Node 20.9 or newer (`.nvmrc` pins 22). Next 16, React 19.

## Quick start

```bash
npm install
npm run import   # normalises listing data into data/listings.json
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build    # runs the import, then builds
npm start
```

## Importing Outscraper data

1. Export your Google Maps results from Outscraper as **XLSX**, **CSV** or **JSON**.
2. Drop the file(s) into `data/outscraper/`.
3. Run `npm run import` (this also runs automatically as part of `npm run build`).

Every file in that folder is merged and normalised into `data/listings.json`,
which is the only listing source the site reads. Recognised columns include
`name`, `site`, `category`, `subtypes`, `phone`, `full_address`, `street`,
`city`, `us_state`, `postal_code`, `latitude`, `longitude`, `rating`, `reviews`,
`reviews_link`, `location_link`, `photos_count`, `range`, `business_status`,
`verified`, `about`, `working_hours` and `place_id`. Unknown columns are ignored
and missing ones degrade gracefully.

The importer reads `.xlsx` directly, with no dependencies: an xlsx is a zip of
XML parts, so it walks the zip central directory and reads the worksheet and
shared-string tables itself.

It filters as it goes, and prints what it dropped:

- **Outside Georgia.** A radius search returns neighbouring states; rows whose
  `state_code` is not GA are skipped (170 of 1,096 in the current export).
- **Not education.** Rows whose category and subtypes contain no education
  signal are skipped. A business with an off-topic primary category is kept when
  it also reports itself as a tutoring or learning business.

The importer also:

- builds a URL slug per business (`/partners/<business-name>-<city>`), de-duplicating collisions;
- parses `working_hours` from JSON, dict or `"Monday: 9AM-5PM, ..."` string forms;
- tags each listing with subject areas (math, reading, English, test prep, STEM,
  special needs, early learning, homework help, online) used by the `/find`
  subject pages;
- ranks listings by rating weighted with review volume;
- parses the `about` column, which holds a JSON map of attribute groups rather
  than prose, into a features list ("Online classes", "Wheelchair accessible
  entrance", and so on);
- writes a factual summary per listing when the export carries no `description`,
  built only from fields that are present: category, place, subtypes, features,
  open days and review data;
- captures the photo, street view, logo, booking link and the 1-5 star review
  breakdown.

### Sample data

Until an export is present, the importer falls back to
`data/sample-listings.json` and flags the build as sample data. Every listing
page then shows a "sample data" notice. The placeholder rows are deliberately
fictional (invented names, 555 numbers, example.com sites) so no real business
is ever misrepresented. Regenerate them with `node scripts/make-sample-data.mjs`.

Adding a real export replaces them automatically — no code changes needed. City
and subject pages under `/find`, sitemap entries and internal links are all
generated from the data.

## Headings

H1s and H2s render in AP-style title case via `titleCase()` in `lib/text.ts`.
It is deliberately non-destructive: a word already carrying a capital is left
alone, so acronyms (ZIP, GA, SAT), place names (DeKalb, LaGrange) and headings
that were already title cased pass through unchanged. Generated headings are
run through it at render (article sections, listicle headings, related-link
blocks); static JSX headings were converted in place.

## Pagination and thin pages

The directory is ~900 centers, so listing pages are paginated at 30 per page
(`lib/pagination.ts`): page 1 sits at the base path and later pages at
`/page/<n>`. Without it `/partners` alone was a 4.7 MB document; it is now about
220 KB per page. Each page carries its own canonical URL, continuous numbering
and `ItemList` structured data, and every page is in the sitemap.

City pages, and city+subject pages (below), with only one listing are too thin
to index. They stay crawlable and linked so nothing 404s, but they are marked
`noindex, follow` and left out of the sitemap; they become indexable
automatically once a second center is listed there.

## County and ZIP code pages

`lib/content/counties.ts` holds a hand-maintained city to county lookup and
groups the listings by county. The export ships a `county` column, but it
contains Google's neighbourhood name ("Buckhead", "Midtown Atlanta"), so it is
unusable; the lookup is keyed on `citySlug` instead. **The county assignments
are best-effort and should be checked against an authoritative source before
being treated as an official record** — a few Georgia towns straddle a county
line and are mapped to the county holding the town centre.

That produces two more programmatic page types under `/find`, both ranked
listicles like every other find page:

- `/find/tutoring-centers-in-<county>-county` — "Tutoring & Learning Centers in
  Fulton County Georgia", listing every center in the county and linking to
  each city it covers.
- `/find/tutoring-centers-in-<zip>` — "Tutoring & Learning Centers in 30309",
  with the city and county the ZIP sits in.

Both carry copy generated from their own data (constituent cities, subject mix
with counts, rating and review aggregates), so no two pages share boilerplate.
`/counties` and `/zip-codes` are the hubs listing every county and ZIP page;
both are in the header nav, the footer and the Find hub, and both carry a
client-side ZIP / county / city search (`components/CountyZipSearch.tsx`).

## Program-type pages

`lib/content/categories.ts` defines five page families built from the Google
business categories in the export's `subtypes` column, rather than from the
derived subject tags. Each has a statewide parent at
`/find/<type>-in-georgia` and a page per city that has a match:

| Page family | Listings | City pages |
| --- | --- | --- |
| After School Programs | 240 | 72 |
| Learning Centers | 227 | 72 |
| Private Tutors | 118 | 52 |
| Educational Consultants | 131 | 53 |
| Math Schools | 58 | 34 |

These describe what kind of business a provider is, so the copy is written per
category rather than templated: an after-school program is childcare-shaped and
priced monthly, an educational consultant does not teach at all, a math school
places by fluency rather than school grade. Each variant supplies its own
intro, its own advice section (which replaces the shared "How to Choose Between
These Centers" prose via `FindPage.advice`) and its own FAQ set.

Linking runs both ways: a city page lists the program types available in it, a
program-type city page links up to its statewide parent, across to the same
type in other cities, and out to the city and county pages.

## Keyword pages

`KEYWORD_VARIANTS` in `lib/content/find.ts` defines page families that target a
specific search phrase per city:

| Page | Sourced from | Cities |
| --- | --- | --- |
| Online Tutoring Services in [City] Georgia | the `online-tutoring` tag | 66 |
| SAT & ACT Tutoring in [City] Georgia | the `test-prep` tag plus explicit SAT/ACT mentions | 35 |
| SAT Tutoring & Prep in [City] Georgia | listings naming the SAT | 4 |
| ACT Tutoring & Prep in [City] Georgia | listings naming the ACT | 4 |

A variant may declare `replaces`, naming the generic "<Service> Tutors in
[City], GA" combo it supersedes; that combo is then skipped so two pages never
carry the same listings. Online and test prep are replaced this way, and
`next.config.ts` redirects the retired URLs.

SAT and ACT are matched case-sensitively (`\bSAT\b`) against the business name,
category, subtypes and summary, so "impact" or "sat down" cannot match. Only 4
Georgia cities in the current data name either test explicitly, which is why
those two families are small — they are built from real signal rather than
assigned to every test-prep centre.

## City + subject pages

For every city/subject pair with at least one listing, `lib/content/find.ts`
also generates a combined page such as `/find/math-tutors-in-atlanta` ("Math
Tutors in Atlanta, GA"), one level deeper than the plain city and subject
pages. Each one links back to its parent city page and parent subject page,
and to sibling combos in the same city or for the same subject, so the
internal linking runs Home → Find → City or Subject → City + Subject →
individual profile. The tutor-style label and slug per subject (`math-tutoring`
→ "Math Tutors" / `math-tutors-in-<city>`) live in the `SERVICE_TUTOR` map in
that file.

## Site structure

```
/                         Home: hero carousel, six hub blocks, SEO sections, FAQs
/find                     Hub: browse by city and subject
/counties                 Hub: every Georgia county in the directory
/zip-codes                Hub: every Georgia ZIP code in the directory
/find-index.json          Static search index behind the Find hub search box
/find/[slug]              City, subject, city+subject, keyword, program-type,
                          county and ZIP pages
                          (e.g. math-tutors-in-atlanta,
                          tutoring-centers-in-fulton-county,
                          tutoring-centers-in-30309)
/find/[slug]/page/[n]     Later pages of a long city, subject or combo list
/partners                 Hub: complete numbered listicle
/partners/page/[n]        Later pages of the directory
/partners/[slug]          Individual business profile (full Outscraper data)
/reviews                  Hub: ratings leaderboard
/reviews/[slug]           Per-business review summary
/costs                    Hub: Georgia pricing overview
/costs/[slug]             Individual cost guides
/blog                     Hub: parent guides
/blog/[slug]              Individual articles
/search                   Hub: site-wide search (also accepts ?q=)
/search/[query]           Query result pages (noindex, follow)
/authors                  Hub: the editorial team
/authors/[slug]           Individual author profiles
/about /contact /disclaimer /privacy /terms /sitemap
/sitemap.xml /robots.txt /ads.txt
```

Internal linking runs Home → Hub → Individual page, and every individual page
links back to its hub, to sibling pages and to the homepage.

## Photography and artwork

Original photographs live in `assets/source-photos/` (Next does not serve that
directory). `npm run photos` writes optimised banner crops and inline widths
into `public/photos/`, which is what pages load. Swap a source file and re-run
the script to change the artwork everywhere it appears.

`assets/source-photos/README.md` records which photo is used where, and why one
supplied image is deliberately unused (it carries another company's branding).
Confirm you hold a licence for each photograph before launch.

Every page opens with the same banner treatment (`components/PageBanner.tsx`):
artwork, a title bar carrying the H1, and an optional panel of key facts.
Business profile pages use that business's own photo from the Outscraper export
as the banner, falling back to the site artwork when the export has none or the
remote image fails.

## Authors

Guides and cost pages carry a byline. Author profiles live in
`lib/content/authors.ts`, avatars are generated by `scripts/make-avatars.mjs`,
and each author gets a page at `/authors/<slug>` plus an entry in the sitemap,
the search index and `Article` structured data.

The supplied profiles describe editorial roles and deliberately claim no
degrees, licences or named institutions. **Replace the names and biographies
with the real people who write for the site before publishing** rather than
presenting invented writers as real ones.

## Brand assets

`npm run brand` regenerates the logo, icons, hero artwork and author avatars.
`node scripts/make-brand.mjs` alone regenerates `public/logo.svg`, `public/logo-mark.svg`,
`app/icon.svg`, `public/favicon.ico`, `app/apple-icon.png`, `public/icon-192.png`,
`public/icon-512.png` and `public/og-image.png` from the SVG source in that script.

## Configuration

| What | Where |
| --- | --- |
| Site name, domain, email, social links, AdSense client | `lib/site.ts` |
| Header and footer links, hub blocks | `lib/site.ts` |
| Security headers and CSP | `next.config.ts` |
| Redirects | `next.config.ts` |
| Blog, cost guide and find-page copy | `lib/content/` |
| Author profiles | `lib/content/authors.ts` |
| Program-type page copy | `lib/content/categories.ts` |
| City to county lookup | `lib/content/counties.ts` |
| Heading title casing | `lib/text.ts` |
| Photo assignments | `lib/photos.ts` |

### Environment variables

| Variable | Purpose |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | Optional. Where `/api/contact` forwards validated submissions (any JSON webhook: email service, form backend, automation). Without it the form tells visitors to email directly instead of silently dropping messages. |
| `STRIPE_SECRET_KEY` | Resume builder subscription. A Stripe secret key (`sk_live_…`). |
| `STRIPE_PRICE_ID` | Resume builder subscription. The id of a recurring monthly Stripe price at $5.99 (`price_…`). |
| `SESSION_SECRET` | Resume builder subscription. At least 32 characters of random data, used to sign the account cookie. Generate with `openssl rand -base64 48`. Rotating it signs everyone out. |

### Turning the resume builder subscription on

All three variables above must be set together. With any of them missing the
builder runs as a free tool: `/api/resume/download` skips the paywall, the
account panel shows download buttons rather than a checkout, and the pricing
copy, the subscription section of the terms page and the `Offer` in the page
JSON-LD are all left out. Set them and the paywall, the pricing copy and the
terms section switch on together, with no code change.

In the Stripe dashboard you need a product with a recurring monthly price
(that price's id goes in `STRIPE_PRICE_ID`) and the customer billing portal
enabled, since the cancel link in the account panel opens it. The Stripe calls
in `lib/billing.ts` are plain `fetch` requests against the REST API rather than
the SDK, so there is no dependency to install.

What the gate does and does not stop: `/api/resume/download` asks Stripe
whether the signed-in customer has a live subscription before it returns a
byte, so the file downloads are genuinely gated. Printing the preview is
blocked by a print stylesheet keyed off `data-locked`, which stops an
unsubscribed print dialog but is client-side and can be worked around by
someone determined. The resume itself is only ever transmitted at download
time and is not stored.

## URLs

Routes are lowercase and case-sensitive under Next 16, so `/Find` returns 404
rather than duplicating `/find`; every internal link and canonical tag uses the
lowercase form. Trailing slashes redirect to the canonical path automatically
(`trailingSlash: false`). There is deliberately **no middleware** — the site is
fully static plus one API route, and an edge function in front of every request
is a runtime failure mode with nothing to gain here.

## Maps

Map views are rendered with plain OpenStreetMap raster tiles and no third-party
JavaScript, which keeps the CSP tight. Heavy production traffic should move to a
tile provider with a suitable plan (or a self-hosted tile server) and update the
tile URL in `components/MapView.tsx` and `lib/map.ts` plus the `img-src` entry in
`next.config.ts`. Individual listing pages show a lazy-loaded minimap pinned on
the listing (`components/ListingMinimap.tsx`) when coordinates or a street
address are present, plus a Get directions link. The default href is a Google
Maps directions URL. A deferred script (`public/directions.js`) rewrites that
link to Apple Maps on iPhone and iPad, and opens it in the same tab on mobile
so the device maps app can take over. Desktop keeps Google Maps in a new tab.

## Security

See [SECURITY.md](./SECURITY.md).
