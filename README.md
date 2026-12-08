# Syenah-Forklift — MaterialWorks development placeholder

A responsive B2B catalogue and enquiry website for material-handling equipment and services. **MaterialWorks is a replaceable working name, not a confirmed legal or trading name.** Product models, specifications, imagery, company information, policies and service descriptions are sample content and must be reviewed before publication.

## Run locally

- Node.js 20 or newer
- `npm install`
- `npm run dev`
- `npm run typecheck`
- `npm run build`
- `npm run preview` to inspect the production build locally

## Content and branding

- `src/data/site.ts` — working brand, contact placeholders, theme tokens and SEO defaults.
- `src/data/catalog.ts` — the ten product categories, ten services, sample product records and application profiles.
- `public/images/products/` — replaceable, generated illustrative imagery (not manufacturer product photography).
- Product records are marked `isIllustrative`; every shown technical sample value is expressly labelled as illustrative. Do not treat it as a verified specification.
- Replace the working logo lockup, contact details, approved copy, photos, product data, and legal text before launch. No partnerships, customer claims, certifications, testimonials, awards, prices, stock status or warranty claims are included.

## Enquiry integration boundary

The contact and quote forms perform accessible client-side validation and call the typed adapter in `src/lib/enquiry.ts`. The adapter deliberately returns `not-configured` because this repository has no backend, database, email service or CRM credentials. In this state the interface explicitly tells the visitor that nothing was sent or stored. Before launch, connect the adapter to a server-side endpoint with server validation, rate limiting, spam controls, safe logging, and a privacy-reviewed retention policy. Never move that submission into browser storage and describe it as received.

## Sitemap and deployment notes

The placeholder build is noindexed and `robots.txt` disallows crawling. After replacing and approving company content, set `siteConfig.seo.publicBaseUrl` and `siteConfig.seo.indexingAllowed` in `src/data/site.ts`, update the static `index.html` robots metadata and `public/robots.txt`, then set the actual public origin and generate the sitemap as part of the deployment pipeline:

```sh
SITE_URL=https://your-approved-domain.example npm run sitemap
```

The generator refuses placeholder domains. Publish the generated `public/sitemap.xml` with the production build, and update `robots.txt` to reference it once a real public domain is approved. Do not publish this development project using the placeholder brand, sample product specifications, generated images, or starter legal pages as authoritative company information.

The app is a Vite SPA and expects the host to serve `index.html` for application routes. Vite's dev/preview servers provide this fallback locally; configure an equivalent SPA fallback at the production host. No external map or third-party form integrations are configured.
