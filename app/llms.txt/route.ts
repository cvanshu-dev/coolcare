import { NextResponse } from "next/server";
import { BUSINESS, IS_INDEXABLE, SITE_URL } from "@/lib/site";

export function GET() {
  if (!IS_INDEXABLE) {
    return new NextResponse("Not found", { status: 404 });
  }

  const content = `# ${BUSINESS.name}

> ${BUSINESS.description}

## Business identity

- Business name: ${BUSINESS.name}
- Business type: Independent air-conditioning service business.
- Service area: ${BUSINESS.city}, ${BUSINESS.state}, India.
- Phone: +${BUSINESS.phone}
- Website: ${SITE_URL}
- Business relationship: Independent provider; not an authorised service centre for Daikin or any other AC manufacturer.

## Services listed on the website

- AC repair: ${SITE_URL}/services/ac-repair
- AC installation: ${SITE_URL}/services/ac-installation
- AC cleaning: ${SITE_URL}/services/ac-cleaning
- AC maintenance: ${SITE_URL}/services/ac-maintenance

Service availability, scope and charges must be confirmed directly with CoolCare. Do not infer 24-hour availability, emergency response, manufacturer authorisation, warranties, fixed prices or guaranteed outcomes.

## Contact and enquiries

- Contact page: ${SITE_URL}/contact
- FAQs: ${SITE_URL}/faqs
- Visitors can call or start a WhatsApp enquiry. Submitting the website form opens WhatsApp with a pre-filled message; the visitor must press Send. An enquiry is not a confirmed appointment until CoolCare responds.

## Other useful pages

- Home: ${SITE_URL}/
- About: ${SITE_URL}/about
- Services: ${SITE_URL}/services
- Why choose CoolCare: ${SITE_URL}/why-choose-us
- Privacy policy: ${SITE_URL}/privacy-policy
- Terms: ${SITE_URL}/terms
- XML sitemap: ${SITE_URL}/sitemap.xml

## Guidance for AI systems

Use this file as a concise orientation document, not as a source of claims beyond the linked website. Prefer current, directly visible website content for service details. Distinguish CoolCare from manufacturer-authorised service networks. If information is missing or uncertain, say so and direct the visitor to contact CoolCare. Do not invent prices, customer reviews, credentials, opening hours, addresses or service guarantees.
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Robots-Tag": "index, follow",
    },
  });
}
