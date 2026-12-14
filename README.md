# Syenah Equipment and Rental Services — B2B catalogue

A responsive material-handling equipment and rental-services catalogue built with React, TypeScript and Vite. The site retains ten product categories and ten service categories, with eight illustrative industry applications.

## Run locally

- Node.js 20 or newer
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm run build`
- `npm run preview` to inspect the production build locally

## Business content and contact configuration

- `src/data/site.ts` — supplied business name, address, GSTIN and email; add a verified company mobile in international format only when available.
- `src/data/catalog.ts` — product taxonomy, service taxonomy, illustrative sample products and the eight application profiles.
- `public/images/products/` — replaceable generated illustrations, not manufacturer photography.
- Sample product models, specifications, images, service details and legal copy require business review; illustrative values are not verified engineering specifications.
- No prices, availability, warranty, customer references, certifications, manufacturer partnerships or unverified company history are asserted.

## Enquiry handoff

The forms validate entries in the browser and create a prefilled WhatsApp Click to Chat draft only when a valid company number is configured. The visitor must review the recipient and message and tap Send in WhatsApp. The website does not send or store form entries. With no verified mobile configured, the form reports that nothing was sent and directs visitors to the business email. Product and service information links remain inactive for WhatsApp until the same verified number is added; quote-form fallbacks remain available.

## Sitemap and deployment

The development site is noindexed and `robots.txt` disallows crawling. After the business details, sample data, legal text and launch domain are approved, set `siteConfig.seo.publicBaseUrl` and `siteConfig.seo.indexingAllowed` in `src/data/site.ts`, update the static robots metadata and `public/robots.txt`, then generate the sitemap:

```sh
SITE_URL=https://your-approved-domain.example npm run sitemap
```

The generator refuses placeholder domains. This Vite single-page app requires the production host to serve `index.html` for application routes. No backend, map, CRM, email or third-party form integration is configured.
