import { ArrowUpRight, Check, ClipboardList, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getService, productCategories, services } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { buildQuickEnquiryMessage, createWhatsAppUrl } from '../lib/whatsapp';
import { Breadcrumbs, ButtonLink, Eyebrow, SectionHeading, TextLink } from '../components/Primitives';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getService(slug);
  usePageMeta(
    service?.name ?? 'Service not found',
    service ? `${service.shortDescription} Service scope and coverage are subject to confirmation.` : 'The requested service record could not be found.',
    service ? `/services/${service.slug}` : undefined,
    !service,
  );
  if (!service) return <NotFoundPage />;
  const relatedCategories = productCategories.filter((category) => service.relatedCategoryIds.includes(category.id));
  const relatedServices = services.filter((item) => item.id !== service.id && item.relatedCategoryIds.some((categoryId) => service.relatedCategoryIds.includes(categoryId))).slice(0, 3);
  const quoteUrl = `/request-a-quote?type=service&category=${service.id}`;
  const whatsappUrl = createWhatsAppUrl(buildQuickEnquiryMessage({ subjectType: 'service', subject: service.name }));

  return (
    <>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]} />
      <section className="service-detail-hero section-pad-top">
        <div className="container service-detail-hero-grid">
          <div className="service-detail-copy">
            <Eyebrow>Service / {String(services.findIndex((item) => item.id === service.id) + 1).padStart(2, '0')}</Eyebrow>
            <h1>{service.name}</h1>
            <p className="service-detail-lead">{service.shortDescription}</p>
            <p className="service-detail-body">{service.description}</p>
            {whatsappUrl
              ? <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Ask about this service on WhatsApp<MessageCircle size={16} aria-hidden="true" /></a>
              : <ButtonLink to={quoteUrl}>Discuss this service</ButtonLink>}
            <p className="service-coverage-note">Service availability, scope, timing and coverage must be confirmed for your location. {whatsappUrl ? 'WhatsApp opens a draft for you to review and send.' : 'WhatsApp contact remains inactive until a verified company number is configured.'}</p>
          </div>
          <div className="service-detail-image"><SafeImage src={service.image} alt={service.imageAlt} loading="eager" fetchPriority="high" /><span className="image-caption">ILLUSTRATIVE APPLICATION IMAGE</span></div>
        </div>
      </section>

      <section className="service-need-section section-pad section-light"><div className="container service-need-grid"><div><span className="section-overline">The requirement / 01</span><h2>Start with the operational question.</h2></div><div className="service-need-copy"><ClipboardList size={22} aria-hidden="true" /><p>{service.customerNeed}</p><span>Illustrative need — confirm the actual scope with the business.</span></div></div></section>

      <section className="service-scope-section section-pad"><div className="container service-scope-grid"><div><Eyebrow>Scope / 02</Eyebrow><h2>What a discussion may cover.</h2><p>These points are a starting framework, not a promise of service delivery or a complete scope of work.</p></div><ul className="scope-list">{service.scope.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><Check size={16} aria-hidden="true" /><p>{item}</p></li>)}</ul></div></section>

      <section className="service-process-section section-pad section-dark"><div className="container"><SectionHeading eyebrow="Typical engagement / 03" title="A practical path from enquiry to scope." copy="An illustrative process that can be adapted after the actual service model is approved." light /><div className="service-detail-steps">{service.process.map((step, index) => <article key={step}><span>{String(index + 1).padStart(2, '0')}</span><div className="step-rule" /><h3>{step}</h3><p>{['Provide context and relevant records so the requirement can be understood.', 'Review information, open questions and any site-specific constraints.', 'Confirm next steps, service availability and scope before proceeding.'][index] ?? 'Confirm the agreed scope and responsibilities before work begins.'}</p></article>)}</div></div></section>

      <section className="service-information-section section-pad"><div className="container service-information-grid"><div><span className="section-overline">Prepare an enquiry / 04</span><h2>Useful information to share.</h2><p>Only provide information relevant to your request. Do not send sensitive personal or operational data through this preview form.</p><ButtonLink to={quoteUrl}>Open service enquiry</ButtonLink></div><ul className="information-checklist">{service.informationToProvide.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><div><Check size={15} aria-hidden="true" />{item}</div></li>)}</ul></div></section>

      {relatedCategories.length > 0 && <section className="service-related-section section-pad section-light"><div className="container"><SectionHeading eyebrow="Related equipment / 05" title="Connected product categories" action={{ label: 'All products', to: '/products' }} /><div className="related-category-list">{relatedCategories.slice(0, 6).map((category, index) => <Link to={`/products?category=${category.id}`} key={category.id}><span>{String(index + 1).padStart(2, '0')}</span><strong>{category.name}</strong><ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div></div></section>}
      {relatedServices.length > 0 && <section className="other-services-section section-pad"><div className="container"><SectionHeading eyebrow="Further support / 06" title="Related service areas" /><div className="other-service-links">{relatedServices.slice(0, 3).map((item) => <TextLink key={item.id} to={`/services/${item.slug}`}>{item.name}</TextLink>)}</div></div></section>}
      <section className="final-cta-strip"><div className="container final-cta-inner"><div><span className="section-overline">Service enquiry</span><h2>Make the requirement clear. Start a conversation.</h2></div><ButtonLink to={quoteUrl} variant="light">Prepare a service enquiry</ButtonLink></div></section>
    </>
  );
}
