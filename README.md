# CoolCare — AC Service Website

Next.js website for CoolCare, an independent AC service business serving Ahmedabad, Gujarat.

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
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: reserved for GA4 setup after an analytics property is created and privacy/consent handling is agreed.

Never commit `.env.local`, database credentials, API keys or other secrets.

## Main routes

- `/` — Homepage
- `/about` — About CoolCare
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

## Lead handling status

The current contact form prepares an enquiry and opens WhatsApp. The visitor must press Send. The website does not currently store enquiries in a database or provide an admin dashboard.

A production lead-management system still requires:
1. A selected PostgreSQL provider and database.
2. Server-side lead API and validation.
3. Admin authentication and protected lead dashboard.
4. Notification provider and verified sender configuration.
5. Database migrations, backups and retention rules.

Do not claim that leads are stored until those components are deployed and tested.

## SEO and deployment

The temporary Vercel domain is intentionally non-indexable. Before launch:
1. Purchase and connect the permanent domain.
2. Set `NEXT_PUBLIC_SITE_URL` to that domain.
3. Verify canonical URLs, robots.txt and sitemap.xml.
4. Set `NEXT_PUBLIC_INDEXING_ENABLED=true`.
5. Verify the domain in Google Search Console and submit the sitemap.
6. Create and verify the Google Business Profile using accurate business details.

## Business accuracy

CoolCare is an independent AC service business. Do not describe it as an authorised Daikin service centre or imply manufacturer affiliation. Confirm service availability, charges, warranty terms, business hours, phone number and public address before publishing or advertising them.
