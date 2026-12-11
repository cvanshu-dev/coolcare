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
- `NEXT_PUBLIC_INDEXING_ENABLED`: keep false on preview/staging. Enable only after the permanent domain is connected and verified.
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

## SEO and launch checklist

The temporary Vercel domain is intentionally non-indexable. Before public launch:

1. Purchase and connect the permanent domain.
2. Set `NEXT_PUBLIC_SITE_URL` to the permanent HTTPS domain.
3. Verify canonical URLs, `robots.txt`, `sitemap.xml` and `/llms.txt`.
4. Confirm the production robots rules allow the search and AI retrieval crawlers you intend to reach the public pages.
5. Set `NEXT_PUBLIC_INDEXING_ENABLED=true` only after the permanent domain is live.
6. Verify the domain in Google Search Console and submit `/sitemap.xml`.
7. Create and verify the Google Business Profile using accurate business details and the correct service-area or storefront configuration.
8. Add a GA4 measurement ID only after creating the analytics property and reviewing the privacy notice.
9. Confirm the business phone number, service coverage, working hours and service availability before advertising.

## Business accuracy

The business owner states that the business is authorised to operate using the Daikin name. Do not infer a separate dealer, authorised service-centre, agent or manufacturer-warranty status unless that specific scope is documented. Confirm service availability, charges, warranty terms, business hours, phone number and any customer-facing address before publishing or advertising them.
