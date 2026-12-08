import { writeFile } from 'node:fs/promises';

const siteUrl = process.env.SITE_URL?.trim().replace(/\/$/, '');
if (!siteUrl || !/^https:\/\//i.test(siteUrl) || /example\.(com|org|net)|your-approved-domain|localhost/i.test(siteUrl)) {
  console.error('Set SITE_URL to the approved production HTTPS origin before generating a sitemap.');
  process.exit(1);
}

const staticRoutes = [
  '/', '/products', '/services', '/industries', '/about', '/contact',
  '/request-a-quote', '/privacy-policy', '/terms',
];
const productSlugs = [
  'manual-pallet-truck-sample', 'electric-pallet-truck-sample', 'pallet-stacker-sample',
  'counterbalance-forklift-sample', 'reach-truck-sample', 'electric-tow-tractor-sample',
  'articulated-forklift-sample', 'modular-conveyor-system-sample', 'pallet-racking-sample',
  'custom-handling-system-sample',
];
const serviceSlugs = [
  'mhe-rental-solutions', 'spare-parts-supply', 'equipment-maintenance-repair',
  'amc-cmc', 'mhe-restoration-refurbishment', 'lead-acid-battery-regeneration',
  'mhe-retrofitting-modernization', 'equipment-installation-commissioning',
  'conveyor-installation-commissioning', 'customized-material-handling-solutions',
];
const routes = [
  ...staticRoutes,
  ...productSlugs.map((slug) => `/products/${slug}`),
  ...serviceSlugs.map((slug) => `/services/${slug}`),
];
const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const body = routes.map((route) => `  <url><loc>${escapeXml(siteUrl + route)}</loc></url>`).join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml);
console.info(`Wrote sitemap with ${routes.length} URLs for ${siteUrl}`);
