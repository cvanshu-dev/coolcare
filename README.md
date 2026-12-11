# Daikin — AC Service Website

Next.js website for Daikin AC repair, installation, cleaning and maintenance services serving Ahmedabad, Gujarat.

## Stack

- Next.js 16.4.6 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Vercel deployment

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment variables

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL`: canonical website origin.
- `NEXT_PUBLIC_INDEXING_ENABLED`: optional opt-out; set to `false` for a custom-domain preview. Production custom domains are indexable by default, while local hosts and `*.vercel.app` remain noindex.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional GA4 measurement ID. Analytics loads only after visitor consent.

Never commit `.env.local`, API keys or other secrets.

## Main routes

- `/` — Homepage
- `/about` — About Daikin
- `/services` — Service overview
- `/services/ac-repair` — AC repair
- `/services/ac-installation` — AC installation
- `/services/ac-cleaning` — AC cleaning
- `/services/ac-maintenance` — AC maintenance
- `/why-choose-us` — Service approach
- `/faqs` — Frequently asked questions
- `/contact` — Phone, WhatsApp and enquiry form
- `/privacy-policy` — Privacy information
- `/terms` — Website terms

## Enquiry handling

The contact form opens WhatsApp with the visitor's details pre-filled. The visitor must review the message and press Send in WhatsApp. The website does not claim to store or automatically deliver enquiries.

## SEO launch and ongoing operations

### Technical launch

1. Connect the permanent HTTPS domain and set `NEXT_PUBLIC_SITE_URL` to its canonical origin (no path or trailing slash).
2. Keep the `.vercel.app` hostname noindex. A production custom domain becomes indexable automatically; set `NEXT_PUBLIC_INDEXING_ENABLED=false` on any custom-domain preview that must remain private. Remove any legacy `NEXT_PUBLIC_INDEXING_ENABLED=false` value from the production deployment environment.
3. Before launch, check `/robots.txt`, `/sitemap.xml`, `/llms.txt`, canonical tags, page titles/descriptions, and JSON-LD on the deployed custom domain. The sitemap only lists the public site when indexing is enabled.
4. Choose one hostname (www or non-www) and configure the other hostname to permanently redirect to it at the domain/hosting layer. Confirm HTTP redirects to HTTPS and old routes have no unintended 404s.
5. Add the custom domain as a Domain property in Google Search Console and verify its DNS TXT record. Submit `https://<canonical-domain>/sitemap.xml`; inspect the homepage, service pages and contact page for indexing/canonical issues.
6. Add the domain to Bing Webmaster Tools, verify ownership (including its Google Search Console import option if preferred), and submit the same sitemap.

### Ahmedabad local SEO

- Focus the existing site on city-level searches: AC repair in Ahmedabad, AC service in Ahmedabad, AC installation in Ahmedabad, AC cleaning in Ahmedabad, and AC maintenance/AMC in Ahmedabad. The service pages link to each other and the contact/FAQ pages; do not create thin pages for individual neighbourhoods.
- Only name additional localities once service coverage there is confirmed. Ask customers for their locality or PIN code so enquiries can be qualified honestly.
- Claim or create the Google Business Profile using the real business name and the accurate service-area or storefront setup. Select the most accurate primary category, add only services actually available, and keep phone, website and service area consistent with the website. Do not publish a residential address unless the business is eligible and chooses to show it.
- Request honest reviews from real customers after completed work, without incentives or review gating. Reply helpfully and never create or purchase reviews.
- Keep core local citations consistent (business name, phone, website and—only where appropriate—address) across legitimate Indian business directories, trade associations and supplier/partner listings. Correct duplicates and outdated details rather than creating mass submissions.
- Earn local links through real supplier relationships, community participation, trade associations and useful Ahmedabad home-maintenance resources. Avoid paid link schemes, bulk directory blasts, reciprocal-link networks and fabricated sponsorships.
- Review the local pack and organic results for the target queries monthly. Compare verified Google Business Profile categories/service details, service-page coverage, review themes, useful FAQs, crawlable internal links and legitimate local referring domains. Treat competitor claims and review counts as time-sensitive; do not copy unverifiable promises or content.

### Analytics and monitoring

- Create a GA4 property and web stream for the canonical domain, then configure `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Analytics remains off until a visitor accepts the on-site consent prompt.
- The site records `contact_intent` events for phone, WhatsApp and WhatsApp-form hand-offs. A hand-off is not proof that a call connected or a WhatsApp message was sent; reconcile analytics with actual enquiries before treating it as a completed lead.
- Review Search Console indexing, sitemap processing, Core Web Vitals and search performance monthly. Track impressions/clicks for the city/service queries, qualified calls and WhatsApp enquiries, and route-level mobile performance. Fix crawl/indexing errors before expanding content.
- Re-test the production build, canonical host, robots, sitemap, metadata, structured data and conversion hand-offs after any domain, route or analytics change.

## Business accuracy

Do not infer a separate dealer, authorised service-centre, agent or manufacturer-warranty status. Confirm service availability, charges, warranty terms, business hours, phone number and any customer-facing address before publishing or advertising them. No customer ratings, reviews, credentials, opening hours or guarantees are asserted by the site.
