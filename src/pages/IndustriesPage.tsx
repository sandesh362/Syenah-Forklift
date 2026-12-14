import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { applications, productCategories, services } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { Eyebrow, PageIntro, SectionHeading } from '../components/Primitives';
import { ApplicationIcon } from '../components/ApplicationIcon';

export function IndustriesPage() {
  usePageMeta('Industries & applications', 'Explore eight illustrative industry contexts and related material-handling equipment and service categories.', '/industries');
  return (
    <>
      <PageIntro eyebrow="Industry applications / 08 sectors" title="Designed around the work environment." copy="Material movement looks different from one operation to another. Explore these eight industry contexts to identify equipment, service and site questions worth discussing." note="These are illustrative planning contexts—not claims of customer results or confirmed industry specialization. Confirm environmental and safety requirements before selecting equipment." />
      <section className="industries-intro section-pad section-light"><div className="container industries-intro-grid"><div><Eyebrow>Application logic</Eyebrow><h2>Connect a task to the right questions.</h2></div><p>Begin with loads, distances, storage, routes, shift patterns, people and interfaces. The appropriate equipment and service scope can only be confirmed after the actual site and requirements are reviewed.</p></div></section>
      <section className="industries-list-section section-pad"><div className="container industry-list">{applications.map((application, index) => {
        const categories = productCategories.filter((category) => application.categoryIds.includes(category.id));
        const relatedServices = services.filter((service) => application.serviceIds.includes(service.id));
        return <article className="industry-row" id={application.id} key={application.id}>
          <div className="industry-row-number">{String(index + 1).padStart(2, '0')}<span> / {String(applications.length).padStart(2, '0')}</span></div>
          <div className="industry-row-main"><div className="industry-row-heading"><ApplicationIcon applicationId={application.id} size={23} className="industry-app-icon" /><h2>{application.title}</h2></div><p>{application.description}</p><div className="industry-topic-label">Equipment categories</div><div className="industry-chip-list">{categories.map((category) => <Link key={category.id} to={`/products?category=${category.id}`}>{category.name}<ArrowUpRight size={13} aria-hidden="true" /></Link>)}</div><div className="industry-topic-label">Related service areas</div><div className="industry-chip-list industry-service-chips">{relatedServices.map((service) => <Link key={service.id} to={`/services/${service.slug}`}>{service.name}<ArrowUpRight size={13} aria-hidden="true" /></Link>)}</div></div>
          <Link className="industry-row-arrow" to={`/products?category=${categories[0]?.id ?? ''}`} aria-label={`Browse equipment for ${application.title}`}><ArrowUpRight size={20} aria-hidden="true" /></Link>
        </article>;
      })}</div></section>
      <section className="industry-disclaimer section-dark section-pad"><div className="container industry-disclaimer-inner"><span className="section-overline">Not a performance claim</span><h2>Suitability depends on the site.</h2><p>Operational and safety requirements vary. Product selection, layout, system design and service coverage should be checked with qualified people for the actual conditions.</p><Link to="/request-a-quote">Share an application brief<ArrowUpRight size={15} aria-hidden="true" /></Link></div></section>
      <section className="section-pad"><div className="container"><SectionHeading eyebrow="Browse the catalogue" title="Move from context to category." action={{ label: 'View all products', to: '/products' }} /><div className="industries-bottom-links"><Link to="/services">Explore all services<ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/contact">Talk to the team<ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></section>
    </>
  );
}
