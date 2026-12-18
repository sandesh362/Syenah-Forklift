# Syenah Equipment and Rental Services — B2B catalogue

A responsive material-handling equipment and rental-services catalogue built with React, TypeScript and Vite. The site retains ten product categories and ten service categories, with eight illustrative industry applications.

## Run locally

- Node.js 20 or newer
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm run build` — type-checks, builds and pre-renders every public route
- `npm run preview` to inspect the production build locally
- `npm run check:seo` after building to verify route output, metadata, internal links, structured data, icons and launch gates

## Business content and contact configuration

- `src/data/site.ts` — supplied business identity, address, GSTIN and email, plus the company mobile confirmed by the business in international format.
- `src/data/catalog.ts` — product taxonomy, service taxonomy, illustrative sample products and the eight application profiles.
- `public/images/brand/` and `public/icons/` — supplied Syenah logo derivatives used by the interface, share card and browser/mobile icons.
- `public/images/products/` — replaceable generated illustrations, not manufacturer photography.
- Sample product models, specifications, images, service details and legal copy require business review; illustrative values are not verified engineering specifications.
- No prices, availability, warranty, customer references, certifications, manufacturer partnerships or unverified company history are asserted.
- Structured data is limited to factual `Organization` and, once an origin is configured, `WebSite` information. Product, Service and LocalBusiness markup are intentionally omitted while records, scope, coverage and operating details remain unverified.

## Enquiry handoff

Forms validate entries in the browser. **Submit** sends a JSON enquiry to the Formspree endpoint configured in `VITE_FORMSPREE_ENDPOINT`; Formspree must be configured with the verified `syenahinfo@gmail.com` recipient. **Continue to WhatsApp** independently opens a prefilled Click to Chat draft to the configured company mobile; the visitor must review the recipient and tap Send in WhatsApp. The website does not persist form entries.

Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/maejdprl` in each applicable Vercel environment (Production, Preview, and Development as needed), then redeploy. The endpoint is public, but the recipient is controlled and verified in Formspree rather than accepted from browser input. If the variable is missing or invalid, the form presents a retryable configuration error.

## SEO and deployment readiness

The production build pre-renders route HTML so each route has its own initial title, description, robots directive, social text metadata and JSON-LD before JavaScript runs. Canonical URLs and absolute Open Graph/Twitter image URLs are withheld until the approved origin is configured. The client continues to update document metadata on in-app navigation. Product/service sample detail pages and catalogue index pages remain `noindex` while their records are illustrative.

The approved production HTTPS origin has not yet been supplied. For now, `siteConfig.seo.publicBaseUrl` is empty and `siteConfig.seo.indexingAllowed` is `false`; every route sends `noindex, follow`, and no canonical or origin-specific sitemap is published. `robots.txt` allows crawling so a crawler can see those noindex directives. This is not a claim of Google verification or indexing.

After the business approves the exact production origin, company content, technical records and legal text:

1. Set `seo.publicBaseUrl` in `src/data/site.ts` to the exact HTTPS origin only (no path or trailing route).
2. Set `seo.indexingAllowed` to `true` only when the public content is approved. Replace illustrative records and clear their `isIllustrative` flags as applicable; otherwise those routes stay out of the sitemap and remain noindex.
3. Generate the sitemap with the same origin. For example, replace the placeholder below with the exact approved origin:

   ```sh
   SITE_URL='https://<approved-production-host>' npm run sitemap
   ```

   The generator rejects placeholders, non-HTTPS URLs, paths, and origins that do not match `siteConfig.seo.publicBaseUrl`. It excludes noindex routes. Add the resulting absolute sitemap URL to `public/robots.txt` only after the origin is confirmed.
4. Build and verify with `npm run build` and `npm run check:seo`, then deploy the full `dist/` directory. The host must serve each generated route document (or provide an equivalent route fallback) and use `dist/404.html` for missing paths where supported.

No sitemap is generated until these approvals and configuration are in place. No backend, map or CRM integration is configured.
