import { useEffect } from 'react';
import { siteConfig } from '../data/site';

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    if (property) element.setAttribute('property', name);
    else element.setAttribute('name', name);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function usePageMeta(title: string, description: string, path?: string, noIndex = false) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.brandName}`;
    setMeta('description', description);
    setMeta('og:title', document.title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    const indexingAllowed = Boolean(siteConfig.seo.indexingAllowed);
    setMeta('robots', noIndex || !indexingAllowed ? 'noindex, nofollow' : 'index, follow');

    const publicBaseUrl = String(siteConfig.seo.publicBaseUrl).trim();
    const canonicalUrl = publicBaseUrl && path
      ? `${publicBaseUrl.replace(/\/$/, '')}${path}`
      : '';
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
    } else {
      canonical?.remove();
    }
  }, [title, description, path, noIndex]);
}
