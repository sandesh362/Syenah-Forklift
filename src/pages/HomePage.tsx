import { ArrowDownRight, ArrowUpRight, Boxes, ClipboardCheck, Factory, Truck, Warehouse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { applications, productCategories, products, services } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { ButtonLink, Eyebrow, IllustrativeNotice, SectionHeading, TextLink } from '../components/Primitives';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

const applicationIcons = [Warehouse, Factory, Truck, Boxes, ClipboardCheck];

export function HomePage() {
  usePageMeta('Material Handling, Considered', 'Explore illustrative material-handling equipment and service categories. MaterialWorks is a replaceable development placeholder identity.', '/');
  const featuredProducts = products.filter((product) => product.featured).slice(0, 3);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-image"><SafeImage src="/images/products/forklift-trucks.jpg" alt="Counterbalance forklift working in a high-bay warehouse" loading="eager" fetchPriority="high" /></div>
        <div className="home-hero-overlay" />
        <div className="container home-hero-inner">
          <div className="home-hero-copy">
            <Eyebrow light>Equipment / service / systems</Eyebrow>
            <h1>Move every load<br /><em>with more certainty.</em></h1>
            <p>A considered starting point for equipment, service and material-flow conversations. Tell us what your operation needs to move.</p>
            <div className="hero-actions"><ButtonLink to="/products">Explore products</ButtonLink><ButtonLink to="/request-a-quote" variant="outline-light">Request a quote</ButtonLink></div>
            <div className="hero-trust-line"><span className="hero-trust-dot" />Working brand and sample content — company details to be confirmed</div>
          </div>
          <div className="hero-side-note"><span>01 — MATERIAL FLOW</span><span>From the first move<br />to the wider system.</span></div>
          <a className="hero-scroll-link" href="#equipment"><span>Scroll to explore</span><ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="home-intro-strip">
        <div className="container home-intro-grid"><span className="section-overline">A working platform</span><p>Equipment discovery, operational support and project conversations—organized around the work to be done.</p><Link to="/about">About this placeholder<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </section>

      <section id="equipment" className="category-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="Equipment / 10 categories" title="Start with the movement." copy="Browse by equipment type, then bring the load, environment and operating pattern into the conversation." action={{ label: 'View complete catalogue', to: '/products' }} />
          <div className="category-grid">{productCategories.map((category, index) => <CategoryCard key={category.id} category={category} index={index} />)}</div>
        </div>
      </section>

      <section className="application-section section-pad section-light">
        <div className="container">
          <SectionHeading eyebrow="Applications / illustrative" title="Every site moves differently." copy="These example environments are prompts for requirements discovery, not claims about customer experience or proven outcomes." action={{ label: 'Explore applications', to: '/industries' }} />
          <div className="application-grid">{applications.map((application, index) => {
            const Icon = applicationIcons[index] ?? Boxes;
            return <article className="application-card" key={application.id}><span className="application-card-number">0{index + 1}</span><Icon size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{application.title}</h3><p>{application.description}</p><Link to={`/industries#${application.id}`} aria-label={`Explore ${application.title}`}><ArrowUpRight size={16} aria-hidden="true" /></Link></article>;
          })}</div>
        </div>
      </section>

      <section className="featured-equipment-section section-pad">
        <div className="container"><SectionHeading eyebrow="Sample records / 03" title="A preview of the catalogue." copy="The sample records demonstrate product discovery and technical layouts. Values shown on detail pages are illustrative and require verification." action={{ label: 'Browse all equipment', to: '/products' }} />
          <IllustrativeNotice compact />
          <div className="product-grid featured-product-grid">{featuredProducts.map((product) => <ProductCard product={product} key={product.id} />)}</div>
        </div>
      </section>

      <section className="services-home-section section-dark section-pad">
        <div className="container">
          <div className="home-services-heading"><div><Eyebrow light>Services / 10 areas</Eyebrow><h2>Support for the full equipment lifecycle.</h2></div><div><p>Rental, parts, maintenance, installation and modernization enquiries sit alongside equipment discovery. Scope and coverage are confirmed for each requirement.</p><TextLink to="/services">Explore all services</TextLink></div></div>
          <div className="home-service-list">{services.map((service, index) => <Link to={`/services/${service.slug}`} key={service.id}><span className="home-service-number">{String(index + 1).padStart(2, '0')}</span><span className="home-service-name">{service.name}</span><span className="home-service-summary">{service.shortDescription}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>
        </div>
      </section>

      <section className="business-approach-section section-pad">
        <div className="container approach-grid">
          <div className="approach-heading"><Eyebrow>Working approach / to be approved</Eyebrow><h2>Good equipment decisions start before the specification.</h2><p>This replaceable copy describes an intended way of working, not an established company claim. Replace it with the approved business approach before publication.</p><TextLink to="/about">About the business</TextLink></div>
          <div className="approach-points">
            {[['01', 'Understand the task', 'Loads, routes, duty cycles, people and site constraints shape useful equipment conversations.'], ['02', 'Consider the whole setup', 'Equipment, storage, parts, service and installation can be considered together where relevant.'], ['03', 'Confirm what is known', 'Technical values, availability, scope and terms must be verified before a decision is made.']].map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={16} aria-hidden="true" /></article>)}
          </div>
        </div>
      </section>

      <section className="maintenance-highlight section-pad section-light">
        <div className="container maintenance-highlight-grid">
          <div className="maintenance-image"><SafeImage src="/images/products/forklift-trucks.jpg" alt="Illustrative forklift equipment in a warehouse environment" /><span>SUPPORT / PLACEHOLDER IMAGE</span></div>
          <div className="maintenance-copy"><span className="section-overline">Service & maintenance</span><h2>Equipment is part of a working system.</h2><p>Rental, replacement parts, maintenance, refurbishment and modernization can all be relevant at different points in an asset’s use. The right scope depends on the equipment, site and business capability.</p><div className="maintenance-links"><Link to="/services/equipment-maintenance-repair">Maintenance & repair<ArrowUpRight size={15} aria-hidden="true" /></Link><Link to="/services/spare-parts-supply">Spare parts supply<ArrowUpRight size={15} aria-hidden="true" /></Link><Link to="/services/mhe-rental-solutions">Rental solutions<ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
        </div>
      </section>

      <section className="home-quote-cta"><div className="container home-quote-inner"><div><Eyebrow light>Start with a requirement</Eyebrow><h2>What needs to move<br /><em>through your operation?</em></h2><p>Share the application, constraints and timing. A real enquiry channel must be connected before messages can be received.</p></div><ButtonLink to="/request-a-quote" variant="light">Discuss your requirements</ButtonLink></div><span className="cta-technical-stamp" aria-hidden="true">MW / MATERIAL FLOW / 2026</span></section>
    </>
  );
}
