import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { PageIntro, ButtonLink, SectionHeading } from '../components/Primitives';
import { ServiceCard } from '../components/ServiceCard';

export function ServicesPage() {
  usePageMeta('Services', 'Explore illustrative material-handling equipment rental, parts, maintenance, installation and customized service enquiry categories.', '/services');
  return (
    <>
      <PageIntro eyebrow="Service capability / 02" title="Support that considers the whole operation." copy="From a single repair question to a wider equipment or systems discussion, start with the need and build a clear scope together." note="Service scope, availability and coverage depend on the actual business, location and agreed terms. This page is a replaceable content template." />
      <section className="services-overview section-pad">
        <div className="container">
          <div className="services-overview-intro"><div><span className="section-overline">Service directory / 10 areas</span><h2>Choose the conversation that fits.</h2></div><p>Each service page outlines common questions and the information that can help scope an enquiry. No specific coverage or response commitment is implied.</p></div>
          <div className="service-grid">{services.map((service, index) => <ServiceCard service={service} index={index} key={service.id} />)}</div>
        </div>
      </section>
      <section className="service-process-band section-dark section-pad">
        <div className="container service-process-grid">
          <div><span className="section-overline">A clear starting point</span><h2>Understand the need before defining the work.</h2><p>Share what is happening, where it happens and what equipment or process is involved. The business can then confirm whether it can support the request and what information is needed next.</p><ButtonLink to="/request-a-quote" variant="light">Describe your requirement</ButtonLink></div>
          <div className="process-steps">{['Share the context', 'Review the information', 'Agree a next step'].map((step, index) => <div key={step}><span>0{index + 1}</span><div><h3>{step}</h3><p>{['Equipment, location, timing and operating conditions.', 'Clarify unknowns, constraints and possible scope.', 'Confirm availability, terms and an appropriate follow-up.'][index]}</p></div><ArrowUpRight size={17} aria-hidden="true" /></div>)}</div>
        </div>
      </section>
      <section className="service-links-strip section-pad"><div className="container"><SectionHeading eyebrow="Connected planning" title="Services connect to equipment." copy="Explore product categories, or share a broader operational requirement for review." action={{ label: 'Explore products', to: '/products' }} /><div className="service-links-callout"><Link to="/industries">See application contexts<ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/contact">Contact the team<ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></section>
    </>
  );
}
