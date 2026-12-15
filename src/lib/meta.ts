import { useEffect } from 'react';
import type { PageSeo } from './seo';
import { createSeoDocument } from './seo';

function upsertMeta(key: string, attribute: 'name' | 'property', name: string, content: string | null) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[data-seo="${key}"]`);
  if (content === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('meta');
    element.dataset.seo = key;
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, name);
  element.content = content;
}

function applySeo(page: PageSeo) {
  const seo = createSeoDocument(page);
  let title = document.head.querySelector<HTMLTitleElement>('title[data-seo="title"]');
  if (!title) {
    title = document.head.querySelector<HTMLTitleElement>('title') ?? document.createElement('title');
    title.dataset.seo = 'title';
    if (!title.isConnected) document.head.appendChild(title);
  }
  title.textContent = seo.title;

  upsertMeta('description', 'name', 'description', seo.description);
  upsertMeta('robots', 'name', 'robots', seo.robots);
  upsertMeta('og-type', 'property', 'og:type', seo.openGraph.type);
  upsertMeta('og-site-name', 'property', 'og:site_name', seo.openGraph.siteName);
  upsertMeta('og-title', 'property', 'og:title', seo.openGraph.title);
  upsertMeta('og-description', 'property', 'og:description', seo.openGraph.description);
  upsertMeta('og-url', 'property', 'og:url', seo.openGraph.url);
  upsertMeta('og-image', 'property', 'og:image', seo.openGraph.image);
  upsertMeta('og-image-alt', 'property', 'og:image:alt', seo.openGraph.image ? seo.openGraph.imageAlt : null);
  upsertMeta('og-image-width', 'property', 'og:image:width', seo.openGraph.image ? '1200' : null);
  upsertMeta('og-image-height', 'property', 'og:image:height', seo.openGraph.image ? '630' : null);
  upsertMeta('twitter-card', 'name', 'twitter:card', seo.twitter.card);
  upsertMeta('twitter-title', 'name', 'twitter:title', seo.twitter.title);
  upsertMeta('twitter-description', 'name', 'twitter:description', seo.twitter.description);
  upsertMeta('twitter-image', 'name', 'twitter:image', seo.twitter.image);
  upsertMeta('twitter-image-alt', 'name', 'twitter:image:alt', seo.twitter.image ? seo.twitter.imageAlt : null);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[data-seo="canonical"]');
  if (seo.canonicalUrl) {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.dataset.seo = 'canonical';
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;
  } else {
    canonical?.remove();
  }

  let schema = document.head.querySelector<HTMLScriptElement>('script[data-seo="jsonld"]');
  if (!schema) {
    schema = document.createElement('script');
    schema.dataset.seo = 'jsonld';
    schema.type = 'application/ld+json';
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify(seo.jsonLd);
}

export function usePageMeta(page: PageSeo) {
  const { title, description, path, noIndex, noFollow } = page;
  useEffect(() => {
    applySeo({ title, description, path, noIndex, noFollow });
  }, [title, description, path, noIndex, noFollow]);
}
