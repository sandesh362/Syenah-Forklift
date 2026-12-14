import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Expand, MessageCircle, X } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getCategory, getProduct, products, services } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { buildQuickEnquiryMessage, createWhatsAppUrl } from '../lib/whatsapp';
import { Breadcrumbs, ButtonLink, Eyebrow, IllustrativeNotice, SectionHeading } from '../components/Primitives';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomOpen && !dialog.open) dialog.showModal();
    if (!zoomOpen && dialog.open) dialog.close();
  }, [zoomOpen]);

  usePageMeta(
    product?.name ?? 'Product not found',
    product ? `${product.shortDescription} Illustrative sample record; specifications require verification.` : 'The requested product record could not be found.',
    product ? `/products/${product.slug}` : undefined,
    !product,
  );
  if (!product) return <NotFoundPage />;
  const category = getCategory(product.categoryId);
  const relatedProducts = product.relatedProductIds.map((id) => products.find((item) => item.slug === id)).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedServices = services.filter((service) => product.relatedServiceIds.includes(service.id));
  const quoteUrl = `/request-a-quote?type=product&category=${product.categoryId}&model=${encodeURIComponent(product.model)}`;
  const whatsappUrl = createWhatsAppUrl(buildQuickEnquiryMessage({ subjectType: 'product', subject: product.name, category: category?.name, model: product.model }));

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: category?.name ?? 'Equipment', to: `/products?category=${product.categoryId}` }, { label: product.name }]} />
      <section className="product-detail-hero section-pad-top">
        <div className="container product-detail-grid">
          <div className="product-gallery-column">
            <div className="product-detail-image-wrap">
              <SafeImage src={product.images[0]?.src ?? category?.image ?? ''} alt={product.images[0]?.alt ?? product.name} loading="eager" fetchPriority="high" />
              <span className="product-image-badge">SAMPLE IMAGE / NOT A MANUFACTURER PHOTO</span>
              <button className="image-expand-button" type="button" onClick={() => setZoomOpen(true)} aria-label="Open product image in an enlarged view"><Expand size={17} aria-hidden="true" /> Expand image</button>
            </div>
            <p className="gallery-caption">01 <span>/</span> 01 — Illustrative category image</p>
            <dialog className="image-dialog" aria-label={`Enlarged image of ${product.name}`} ref={dialogRef} onClose={() => setZoomOpen(false)} onClick={(event) => { if (event.target === dialogRef.current) setZoomOpen(false); }}>
              <button className="dialog-close" type="button" onClick={() => setZoomOpen(false)} aria-label="Close enlarged image"><X size={22} /></button>
              <SafeImage src={product.images[0]?.src ?? category?.image ?? ''} alt={product.images[0]?.alt ?? product.name} loading="eager" />
            </dialog>
          </div>
          <div className="product-detail-intro">
            <Eyebrow>{category?.name ?? 'Equipment'} / Sample record</Eyebrow>
            <h1>{product.name}</h1>
            <div className="product-model-line"><span>MODEL REFERENCE</span><strong>{product.model}</strong><span className="sample-status"><span /> Illustrative</span></div>
            <p className="product-detail-lead">{product.shortDescription}</p>
            <div className="product-detail-description"><p>{product.description}</p></div>
            <div className="product-detail-ctas">
              {whatsappUrl
                ? <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Ask about this product on WhatsApp<MessageCircle size={16} aria-hidden="true" /></a>
                : <ButtonLink to={quoteUrl}>Enquire about this product</ButtonLink>}
              <a className="text-link" href="#specifications">View specifications<ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <p className="product-data-note">No pricing, stock availability or manufacturer affiliation is represented on this page. {whatsappUrl ? 'WhatsApp opens a draft for you to review and send.' : 'WhatsApp contact is inactive until a verified company number is configured.'}</p>
          </div>
        </div>
      </section>

      <section className="product-spec-section section-pad" id="specifications">
        <div className="container product-spec-layout">
          <div className="product-spec-main">
            <div className="section-overline">Technical reference / A</div>
            <h2>Specifications</h2>
            <p className="spec-intro">The sample values below demonstrate the catalogue format only. They are not verified engineering specifications.</p>
            <div className="spec-table-wrap"><table className="spec-table"><caption className="sr-only">Illustrative specifications for {product.name}</caption><tbody>{product.specifications.map((spec, index) => <tr key={spec.label}><th scope="row"><span>{String(index + 1).padStart(2, '0')}</span>{spec.label}</th><td>{spec.value}</td></tr>)}</tbody></table></div>
            <IllustrativeNotice compact />
          </div>
          <aside className="product-quote-aside">
            <span className="aside-code">ENQUIRY / {product.id.toUpperCase()}</span>
            <h2>Need a configuration review?</h2>
            <p>Share load details, operating conditions and any constraints. A detailed form creates a WhatsApp draft when a verified company number is configured.</p>
            <ButtonLink to={quoteUrl}>Prepare a detailed enquiry</ButtonLink>
            <div className="aside-response-note"><span className="status-marker" />{whatsappUrl ? ' The form does not store submissions. You review and send the WhatsApp draft.' : ' The form does not store submissions; no message is sent until a verified company number is configured.'}</div>
          </aside>
        </div>
      </section>

      <section className="product-features-section section-pad section-light"><div className="container product-content-grid"><div><Eyebrow>Equipment notes / B</Eyebrow><h2>Configuration considerations</h2><p className="section-body-copy">Use these prompts to build a more useful product conversation. Final equipment selection and technical details must be confirmed with an authorized, qualified supplier.</p></div><ul className="feature-check-list">{product.features.map((feature) => <li key={feature}><Check size={17} aria-hidden="true" /><span>{feature}</span></li>)}</ul></div></section>

      <section className="application-section section-pad"><div className="container application-panel"><div className="application-panel-head"><div className="section-overline">Typical use / C</div><h2>Applications to discuss</h2><p>Illustrative contexts only. Equipment suitability depends on the site, load and operating requirements.</p></div><div className="application-tag-list">{product.applications.map((application, index) => <span key={application}><span>{String(index + 1).padStart(2, '0')}</span>{application}</span>)}</div></div></section>

      {relatedServices.length > 0 && <section className="related-services section-pad section-dark"><div className="container"><SectionHeading eyebrow="Related support / D" title="Keep the whole operation in view." copy="Equipment enquiries may connect with service planning, parts, installation or ongoing support." light /><div className="related-service-links">{relatedServices.map((service, index) => <Link to={`/services/${service.slug}`} key={service.id}><span>{String(index + 1).padStart(2, '0')}</span><strong>{service.name}</strong><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div></div></section>}

      {relatedProducts.length > 0 && <section className="related-products section-pad"><div className="container"><SectionHeading eyebrow="Further exploration / E" title="Related equipment" action={{ label: 'View all products', to: '/products' }} /><div className="product-grid related-product-grid">{relatedProducts.slice(0, 3).map((related) => <ProductCard product={related} key={related.id} />)}</div></div></section>}
      <section className="final-cta-strip"><div className="container final-cta-inner"><div><span className="section-overline">Start with the operation</span><h2>Every specification starts with a real task.</h2></div><ButtonLink to={quoteUrl} variant="light">Discuss your requirements</ButtonLink></div></section>
    </>
  );
}
