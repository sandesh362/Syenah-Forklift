import { getProduct, getService, products, services } from '../data/catalog';
import { siteConfig } from '../data/site';
import { getTelHref, normalizedMobileDigits } from './whatsapp';

export interface PageSeo {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface SeoDocument {
  title: string;
  description: string;
  robots: string;
  canonicalUrl: string | null;
  openGraph: {
    type: 'website';
    siteName: string;
    title: string;
    description: string;
    url: string | null;
    image: string | null;
    imageAlt: string;
  };
  twitter: {
    card: 'summary_large_image';
    title: string;
    description: string;
    image: string | null;
    imageAlt: string;
  };
  jsonLd: Record<string, unknown>;
}

const staticPages: Record<string, PageSeo> = {
  '/': {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    path: '/',
  },
  '/products': {
    title: 'Material Handling Equipment',
    description: 'Browse material-handling equipment categories and illustrative product records from Syenah. Technical specifications require verification.',
    path: '/products',
  },
  '/services': {
    title: 'Material Handling Services',
    description: 'Explore equipment rental, parts, maintenance and installation enquiries. Service scope and availability require confirmation.',
    path: '/services',
  },
  '/industries': {
    title: 'Industries & Applications',
    description: 'Review illustrative material-handling applications across eight industry contexts and connect each to relevant equipment or service categories.',
    path: '/industries',
  },
  '/about': {
    title: 'About Syenah',
    description: 'View the business contact details and Pune address for Syenah Equipment and Rental Services. Company background and capabilities are subject to confirmation.',
    path: '/about',
  },
  '/contact': {
    title: 'Contact Syenah',
    description: getTelHref()
      ? 'Contact Syenah Equipment and Rental Services in Pune by email or mobile. Enquiry forms open a WhatsApp draft for you to review and send.'
      : 'Find the business address and email for Syenah Equipment and Rental Services in Pune. Phone and WhatsApp contact are pending confirmation.',
    path: '/contact',
  },
  '/request-a-quote': {
    title: 'Request a Quote',
    description: normalizedMobileDigits()
      ? 'Prepare a product, rental or service enquiry for Syenah Equipment and Rental Services. Review your details in WhatsApp before sending.'
      : 'Prepare a product, rental or service enquiry for Syenah Equipment and Rental Services. The form does not send or store your details.',
    path: '/request-a-quote',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: 'Draft privacy information for the Syenah Equipment and Rental Services website. Legal controller, jurisdiction, retention and policy terms require review.',
    path: '/privacy-policy',
  },
  '/terms': {
    title: 'Terms of Use',
    description: 'Draft website terms for Syenah Equipment and Rental Services. The legal entity, applicable law and service conditions require confirmation and review.',
    path: '/terms',
  },
};

const serviceSeoTitles: Record<string, string> = {
  'mhe-rental-solutions': 'MHE Rental Solutions',
  'spare-parts-supply': 'Spare Parts Supply',
  'equipment-maintenance-repair': 'Equipment Maintenance & Repair',
  'amc-cmc': 'AMC & CMC Maintenance Contracts',
  'mhe-restoration-refurbishment': 'MHE Restoration & Refurbishment',
  'lead-acid-battery-regeneration': 'Lead-Acid Battery Regeneration',
  'mhe-retrofitting-modernization': 'MHE Retrofitting & Modernization',
  'equipment-installation-commissioning': 'Equipment Installation & Commissioning',
  'conveyor-installation-commissioning': 'Conveyor System Installation & Commissioning',
  'customized-material-handling-solutions': 'Customized Material Handling Solutions',
};

function normalizePath(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] || '/';
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '');
  return withoutTrailingSlash || '/';
}

export function getPageSeo(path: string): PageSeo {
  const pathname = normalizePath(path);
  if (pathname === '/404') {
    return { title: 'Page Not Found', description: 'The page you are looking for could not be found.', noIndex: true, noFollow: true };
  }

  const productMatch = /^\/products\/([^/]+)$/.exec(pathname);
  if (productMatch) {
    const product = getProduct(productMatch[1]);
    if (!product) return { title: 'Page Not Found', description: 'The page you are looking for could not be found.', noIndex: true, noFollow: true };
    return {
      title: product.name,
      description: `${product.shortDescription} Illustrative sample; specifications require verification.`,
      path: pathname,
      noIndex: product.isIllustrative,
    };
  }

  const serviceMatch = /^\/services\/([^/]+)$/.exec(pathname);
  if (serviceMatch) {
    const service = getService(serviceMatch[1]);
    if (!service) return { title: 'Page Not Found', description: 'The page you are looking for could not be found.', noIndex: true, noFollow: true };
    return {
      title: serviceSeoTitles[service.slug] ?? service.name,
      description: `${service.shortDescription} Confirm scope, availability and coverage with the business.`,
      path: pathname,
      noIndex: service.isIllustrative,
    };
  }

  if (pathname === '/products' && products.some((product) => product.published && product.isIllustrative)) {
    return { ...staticPages[pathname], noIndex: true };
  }
  if (pathname === '/services' && services.some((service) => service.published && service.isIllustrative)) {
    return { ...staticPages[pathname], noIndex: true };
  }

  return staticPages[pathname] ?? {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    noIndex: true,
    noFollow: true,
  };
}

export function getPrerenderPaths(): string[] {
  return [
    ...Object.keys(staticPages),
    ...products.filter((product) => product.published).map((product) => `/products/${product.slug}`),
    ...services.filter((service) => service.published).map((service) => `/services/${service.slug}`),
    '/404',
  ];
}

export function getSitemapPaths(): string[] {
  return getPrerenderPaths().filter((path) => path !== '/404' && !getPageSeo(path).noIndex);
}

export function getPublicBaseUrl(): string | null {
  const configuredUrl = String(siteConfig.seo.publicBaseUrl).trim();
  if (!configuredUrl) return null;

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error('siteConfig.seo.publicBaseUrl must be the approved production HTTPS origin.');
  }
  const host = url.hostname.toLowerCase();
  const isPlaceholder = host === 'localhost'
    || host.endsWith('.localhost')
    || host.endsWith('.local')
    || host.endsWith('.example')
    || host.endsWith('.test')
    || host.endsWith('.invalid')
    || /^example\.(com|org|net)$/i.test(host)
    || /your-approved-domain/i.test(host);
  const originOnly = url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password;
  if (url.protocol !== 'https:' || !originOnly || isPlaceholder) {
    throw new Error('siteConfig.seo.publicBaseUrl must be a non-placeholder HTTPS origin with no path, query or fragment.');
  }
  return url.origin;
}

export function createSeoDocument(page: PageSeo): SeoDocument {
  const baseUrl = getPublicBaseUrl();
  const siteIndexingEnabled = Boolean(siteConfig.seo.indexingAllowed && baseUrl);
  const brandShortName = siteConfig.brandName.split(/\s+/)[0] || siteConfig.brandName;
  const title = `${page.title} | ${brandShortName}`;
  const canonicalUrl = baseUrl && page.path ? new URL(page.path, `${baseUrl}/`).toString() : null;
  const imageUrl = baseUrl ? new URL(siteConfig.logo.social, `${baseUrl}/`).toString() : null;
  const robots = page.noIndex
    ? `noindex, ${page.noFollow ? 'nofollow' : 'follow'}`
    : siteIndexingEnabled ? 'index, follow' : 'noindex, follow';

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    name: siteConfig.brandName,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.mobileNumber,
    address: siteConfig.contact.address,
  };
  if (baseUrl) {
    organization['@id'] = `${baseUrl}/#organization`;
    organization.url = baseUrl;
    organization.logo = new URL(siteConfig.logo.full, `${baseUrl}/`).toString();
  }

  const jsonLd: Record<string, unknown> = baseUrl
    ? {
      '@context': 'https://schema.org',
      '@graph': [
        organization,
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: siteConfig.brandName,
          publisher: { '@id': `${baseUrl}/#organization` },
        },
      ],
    }
    : { '@context': 'https://schema.org', ...organization };

  const imageAlt = 'Syenah Equipment and Rental Services logo — Move, Store, Grow';
  return {
    title,
    description: page.description,
    robots,
    canonicalUrl,
    openGraph: {
      type: 'website',
      siteName: siteConfig.brandName,
      title,
      description: page.description,
      url: canonicalUrl,
      image: imageUrl,
      imageAlt,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: page.description,
      image: imageUrl,
      imageAlt,
    },
    jsonLd,
  };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);
}

function metaTag(key: string, attribute: 'name' | 'property', name: string, content: string | null): string {
  return content === null ? '' : `<meta data-seo="${key}" ${attribute}="${escapeHtml(name)}" content="${escapeHtml(content)}">`;
}

export function renderSeoHeadMarkup(page: PageSeo): string {
  const document = createSeoDocument(page);
  const metaTags = [
    metaTag('description', 'name', 'description', document.description),
    metaTag('robots', 'name', 'robots', document.robots),
    metaTag('og-type', 'property', 'og:type', document.openGraph.type),
    metaTag('og-site-name', 'property', 'og:site_name', document.openGraph.siteName),
    metaTag('og-title', 'property', 'og:title', document.openGraph.title),
    metaTag('og-description', 'property', 'og:description', document.openGraph.description),
    metaTag('og-url', 'property', 'og:url', document.openGraph.url),
    metaTag('og-image', 'property', 'og:image', document.openGraph.image),
    metaTag('og-image-alt', 'property', 'og:image:alt', document.openGraph.image ? document.openGraph.imageAlt : null),
    metaTag('og-image-width', 'property', 'og:image:width', document.openGraph.image ? '1200' : null),
    metaTag('og-image-height', 'property', 'og:image:height', document.openGraph.image ? '630' : null),
    metaTag('twitter-card', 'name', 'twitter:card', document.twitter.card),
    metaTag('twitter-title', 'name', 'twitter:title', document.twitter.title),
    metaTag('twitter-description', 'name', 'twitter:description', document.twitter.description),
    metaTag('twitter-image', 'name', 'twitter:image', document.twitter.image),
    metaTag('twitter-image-alt', 'name', 'twitter:image:alt', document.twitter.image ? document.twitter.imageAlt : null),
  ].filter(Boolean);
  const canonical = document.canonicalUrl
    ? `<link data-seo="canonical" rel="canonical" href="${escapeHtml(document.canonicalUrl)}">`
    : '';
  const jsonLd = JSON.stringify(document.jsonLd).replace(/</g, '\\u003c');

  return [
    `<title data-seo="title">${escapeHtml(document.title)}</title>`,
    ...metaTags,
    canonical,
    `<script data-seo="jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].filter(Boolean).join('\n    ');
}
