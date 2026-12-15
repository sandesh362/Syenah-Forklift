import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

function parseApprovedOrigin(value, label) {
  const input = String(value ?? '').trim();
  if (!input) throw new Error(`${label} is required and must be the approved production HTTPS origin.`);

  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error(`${label} must be a valid HTTPS origin, for example the exact production host supplied by the business.`);
  }
  const host = url.hostname.toLowerCase();
  const placeholderHost = host === 'localhost'
    || host.endsWith('.localhost')
    || host.endsWith('.local')
    || host.endsWith('.example')
    || host.endsWith('.test')
    || host.endsWith('.invalid')
    || /^example\.(com|org|net)$/i.test(host)
    || /your-approved-domain/i.test(host);
  const originOnly = url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password;

  if (url.protocol !== 'https:' || !originOnly || placeholderHost) {
    throw new Error(`${label} must be the approved, non-placeholder HTTPS origin with no path, query or fragment.`);
  }
  return url.origin;
}

const vite = await createServer({
  root: projectRoot,
  configFile: resolve(projectRoot, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, watch: { ignored: ['**/*'] } },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { resolve: { externalConditions: ['node', 'module-sync'] } },
});

try {
  const { siteConfig } = await vite.ssrLoadModule('/src/data/site.ts');
  const { getPageSeo, getSitemapPaths, getPublicBaseUrl } = await vite.ssrLoadModule('/src/lib/seo.ts');
  if (!siteConfig.seo.indexingAllowed) {
    throw new Error('Sitemap generation is disabled: approve the launch content and set siteConfig.seo.indexingAllowed to true first.');
  }

  const publicBaseUrl = getPublicBaseUrl();
  if (!publicBaseUrl) throw new Error('Set siteConfig.seo.publicBaseUrl to the approved production HTTPS origin first.');
  const sitemapOrigin = parseApprovedOrigin(process.env.SITE_URL, 'SITE_URL');
  if (sitemapOrigin !== publicBaseUrl) {
    throw new Error(`SITE_URL (${sitemapOrigin}) must exactly match siteConfig.seo.publicBaseUrl (${publicBaseUrl}).`);
  }

  const routes = getSitemapPaths();
  const invalidRoutes = routes.filter((route) => getPageSeo(route).noIndex || !getPageSeo(route).path);
  if (invalidRoutes.length) throw new Error(`Refusing to include noindex or non-canonical routes: ${invalidRoutes.join(', ')}`);
  if (!routes.length) throw new Error('No indexable public routes are available for the sitemap.');

  const escapeXml = (value) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
  const entries = routes.map((route) => `  <url><loc>${escapeXml(`${sitemapOrigin}${route === '/' ? '/' : route}`)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  const outputPath = resolve(projectRoot, 'public/sitemap.xml');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, xml);

  const robotsPath = resolve(projectRoot, 'public/robots.txt');
  const robots = await readFile(robotsPath, 'utf8');
  const sitemapDirective = `Sitemap: ${sitemapOrigin}/sitemap.xml`;
  const robotsWithoutOldSitemap = robots.split(/\r?\n/).filter((line) => !/^Sitemap:/i.test(line.trim()));
  const updatedRobots = `${robotsWithoutOldSitemap.join('\n').trimEnd()}\n\n${sitemapDirective}\n`;
  await writeFile(robotsPath, updatedRobots);
  console.info(`Wrote ${routes.length} indexable, canonical URLs to public/sitemap.xml and updated public/robots.txt for ${sitemapOrigin}.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await vite.close();
}
