import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const distDirectory = resolve(projectRoot, 'dist');
const vite = await createServer({
  root: projectRoot,
  configFile: resolve(projectRoot, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, watch: { ignored: ['**/*'] } },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { resolve: { externalConditions: ['node', 'module-sync'] } },
});

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function normalizePath(pathname) {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

function decodeHtml(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

async function fileExists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

try {
  const { getPageSeo, getPrerenderPaths, getPublicBaseUrl, getSitemapPaths, createSeoDocument } = await vite.ssrLoadModule('/src/lib/seo.ts');
  const { siteConfig } = await vite.ssrLoadModule('/src/data/site.ts');
  const publicBaseUrl = getPublicBaseUrl();
  const routes = getPrerenderPaths();
  const knownRoutes = new Set(routes.map(normalizePath));
  const seenTitles = new Set();
  const seenDescriptions = new Set();
  const discoveredLinks = new Set();

  if (siteConfig.seo.indexingAllowed) assert(publicBaseUrl, 'Indexing is enabled without an approved publicBaseUrl.');
  assert(await fileExists(resolve(distDirectory, 'index.html')), 'Build output is missing dist/index.html. Run npm run build first.');
  assert(await fileExists(resolve(distDirectory, '404.html')), 'Build output is missing the noindex 404.html fallback.');
  assert(await fileExists(resolve(projectRoot, 'public/robots.txt')), 'public/robots.txt is missing.');

  for (const path of routes) {
    const outputPath = path === '/'
      ? resolve(distDirectory, 'index.html')
      : resolve(distDirectory, path.slice(1), 'index.html');
    assert(await fileExists(outputPath), `Missing pre-rendered document for ${path}: ${outputPath}`);
    const html = await readFile(outputPath, 'utf8');
    const page = getPageSeo(path);
    const expected = createSeoDocument(page);
    const title = html.match(/<title data-seo="title">([\s\S]*?)<\/title>/)?.[1];
    const description = html.match(/<meta data-seo="description" name="description" content="([^"]*)"/i)?.[1];
    const robots = html.match(/<meta data-seo="robots" name="robots" content="([^"]*)"/i)?.[1];
    const schema = html.match(/<script data-seo="jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];

    assert(title, `Missing title in the pre-rendered ${path} document.`);
    const decodedTitle = decodeHtml(title);
    assert(decodedTitle === expected.title, `Unexpected title in ${path}: ${decodedTitle}`);
    assert(description, `Missing meta description in the pre-rendered ${path} document.`);
    const decodedDescription = decodeHtml(description);
    assert(decodedDescription === expected.description, `Unexpected meta description in ${path}.`);
    assert(decodedDescription.length <= 160, `Meta description for ${path} exceeds 160 characters.`);
    assert(robots === expected.robots, `Unexpected robots directive for ${path}: ${robots}`);
    assert(!seenTitles.has(decodedTitle), `Duplicate title detected: ${decodedTitle}`);
    assert(!seenDescriptions.has(decodedDescription), `Duplicate description detected for ${path}.`);
    seenTitles.add(decodedTitle);
    seenDescriptions.add(decodedDescription);
    assert(html.includes(`property="og:title" content="${title}"`), `Open Graph title does not match the page title on ${path}.`);
    assert(html.includes(`property="og:description" content="${description}"`), `Open Graph description does not match the meta description on ${path}.`);
    assert(html.includes('name="twitter:card" content="summary_large_image"'), `Twitter card metadata is missing on ${path}.`);
    assert(schema, `Missing JSON-LD on ${path}.`);
    const parsedSchema = JSON.parse(schema);
    const schemaTypes = parsedSchema['@graph']?.map((item) => item['@type']) ?? [parsedSchema['@type']];
    assert(schemaTypes.includes('Organization'), `Organization schema is missing on ${path}.`);
    assert(!/"@type"\s*:\s*"(?:LocalBusiness|Product|Service)"/.test(schema), `Unsupported LocalBusiness, Product or Service schema was added on ${path}.`);
    assert(html.includes('<main id="main-content">'), `The pre-rendered ${path} page has no main content.`);

    const canonical = html.match(/<link data-seo="canonical" rel="canonical" href="([^"]+)"/i)?.[1] ?? null;
    const ogImage = html.match(/<meta data-seo="og-image" property="og:image" content="([^"]+)"/i)?.[1] ?? null;
    if (publicBaseUrl) {
      assert(canonical === expected.canonicalUrl, `Canonical mismatch for ${path}: ${canonical}`);
      assert(ogImage === expected.openGraph.image, `Open Graph image mismatch for ${path}.`);
      if (canonical) assert(canonical.startsWith(`${publicBaseUrl}/`), `Canonical URL for ${path} is not on the approved origin.`);
    } else {
      assert(!canonical, `A canonical URL was published without an approved origin on ${path}.`);
      assert(!ogImage, `An absolute social image URL was published without an approved origin on ${path}.`);
    }
    if (!siteConfig.seo.indexingAllowed || page.noIndex) assert(robots.startsWith('noindex'), `Expected ${path} to remain noindex.`);

    for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const href = decodeHtml(match[1]);
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const url = new URL(href, 'https://internal.invalid');
      const linkedPath = normalizePath(url.pathname);
      assert(knownRoutes.has(linkedPath), `Broken internal link in ${path}: ${href}`);
      discoveredLinks.add(linkedPath);
    }

    for (const match of html.matchAll(/\bsrc="(\/[^"?#]+)"/g)) {
      const assetPath = match[1];
      if (assetPath.startsWith('/assets/')) {
        assert(await fileExists(resolve(distDirectory, assetPath.slice(1))), `Missing built asset referenced by ${path}: ${assetPath}`);
      } else {
        assert(await fileExists(resolve(projectRoot, 'public', assetPath.slice(1))), `Missing public asset referenced by ${path}: ${assetPath}`);
      }
    }
  }

  const manifestPath = resolve(projectRoot, 'public/site.webmanifest');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  assert(manifest.name === siteConfig.brandName, 'Web app manifest does not use the configured business name.');
  for (const icon of manifest.icons ?? []) {
    assert(await fileExists(resolve(projectRoot, 'public', icon.src.replace(/^\//, ''))), `Manifest icon not found: ${icon.src}`);
  }
  for (const iconPath of [
    'favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'favicon-48x48.png', 'apple-touch-icon.png',
    'android-chrome-192x192.png', 'android-chrome-512x512.png', 'images/brand/syenah-logo.png', 'images/brand/syenah-og.jpg', 'icons/syenah-mark-512.png',
  ]) {
    assert(await fileExists(resolve(projectRoot, 'public', iconPath)), `Brand asset missing: public/${iconPath}`);
  }

  const robotsText = await readFile(resolve(projectRoot, 'public/robots.txt'), 'utf8');
  assert(/^User-agent:\s*\*\s*$/m.test(robotsText), 'robots.txt is missing a wildcard user-agent rule.');
  assert(/^Allow:\s*\/\s*$/m.test(robotsText), 'robots.txt should allow crawling so noindex can be observed.');
  assert(!/^Disallow:\s*\/\s*$/m.test(robotsText), 'robots.txt must not block all crawling while page-level noindex is in use.');

  const sitemapPath = resolve(projectRoot, 'public/sitemap.xml');
  if (await fileExists(sitemapPath)) {
    assert(publicBaseUrl && siteConfig.seo.indexingAllowed, 'A sitemap exists before the approved origin and indexing gate are enabled.');
    const sitemap = await readFile(sitemapPath, 'utf8');
    const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    const parsedSitemapUrls = sitemapUrls.map((url) => new URL(url));
    const sitemapRoutes = parsedSitemapUrls.map((url) => normalizePath(url.pathname));
    const expectedSitemapRoutes = [...getSitemapPaths()].map(normalizePath).sort();
    assert(sitemapRoutes.length === expectedSitemapRoutes.length, 'Sitemap route count does not match the approved indexable routes.');
    assert(JSON.stringify([...sitemapRoutes].sort()) === JSON.stringify(expectedSitemapRoutes), 'Sitemap routes do not match the canonical indexable route set.');
    for (const url of parsedSitemapUrls) assert(url.origin === publicBaseUrl && !url.search && !url.hash, `Sitemap URL is not on the approved origin: ${url.href}`);
    for (const route of sitemapRoutes) assert(!getPageSeo(route).noIndex, `Sitemap includes noindex route ${route}.`);
  } else {
    assert(!siteConfig.seo.indexingAllowed, 'The sitemap is missing after production indexing was enabled.');
    const robotsHasSitemap = /^Sitemap:/im.test(robotsText);
    assert(!robotsHasSitemap, 'robots.txt advertises a sitemap that is not present.');
  }

  console.info(`SEO checks passed: ${routes.length} pre-rendered routes, ${seenTitles.size} unique titles, and ${discoveredLinks.size} internal destinations checked.`);
  console.info(`Production origin: ${publicBaseUrl ?? 'not configured'}; indexing: ${siteConfig.seo.indexingAllowed ? 'enabled' : 'intentionally disabled'}.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await vite.close();
}
