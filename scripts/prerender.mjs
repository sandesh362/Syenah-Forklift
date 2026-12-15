import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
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

try {
  const template = await readFile(resolve(distDirectory, 'index.html'), 'utf8');
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const { getPageSeo, getPrerenderPaths, getPublicBaseUrl, renderSeoHeadMarkup } = await vite.ssrLoadModule('/src/lib/seo.ts');
  const { siteConfig } = await vite.ssrLoadModule('/src/data/site.ts');
  const publicBaseUrl = getPublicBaseUrl();

  if (siteConfig.seo.indexingAllowed && !publicBaseUrl) {
    throw new Error('Indexing is enabled but no approved HTTPS origin is configured in src/data/site.ts.');
  }
  if (siteConfig.seo.indexingAllowed) {
    const sitemap = await readFile(resolve(projectRoot, 'public/sitemap.xml'), 'utf8').catch(() => '');
    const robots = await readFile(resolve(projectRoot, 'public/robots.txt'), 'utf8').catch(() => '');
    if (!sitemap.includes('<urlset') || !robots.includes(`Sitemap: ${publicBaseUrl}/sitemap.xml`)) {
      throw new Error('Indexing is enabled but the matching sitemap is missing. Run npm run sitemap with the approved origin before building.');
    }
  }
  if (!template.includes('<!-- SEO_HEAD_START -->') || !template.includes('<!-- SEO_HEAD_END -->')) {
    throw new Error('SEO head markers were not found in the built index.html template.');
  }

  const routes = getPrerenderPaths();
  for (const path of routes) {
    const pageSeo = getPageSeo(path);
    const body = renderToString(
      React.createElement(
        StaticRouter,
        { location: path },
        React.createElement(App),
      ),
    );
    const headMarkup = renderSeoHeadMarkup(pageSeo);
    const html = template
      .replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, `<!-- SEO_HEAD_START -->\n    ${headMarkup}\n    <!-- SEO_HEAD_END -->`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    if (html === template) throw new Error(`Could not inject pre-rendered markup for route ${path}.`);

    const outputPath = path === '/'
      ? resolve(distDirectory, 'index.html')
      : resolve(distDirectory, path.slice(1), 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    if (path === '/404') await writeFile(resolve(distDirectory, '404.html'), html);
  }

  console.info(`Pre-rendered ${routes.length} route documents${publicBaseUrl ? ` for ${publicBaseUrl}` : ''}.`);
  console.info(`Indexing is ${siteConfig.seo.indexingAllowed ? 'enabled' : 'disabled'}; page-level metadata and robots.txt remain authoritative.`);
} finally {
  await vite.close();
}
