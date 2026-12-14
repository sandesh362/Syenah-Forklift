import { ArrowUpRight, CircleDot, Compass, FileText, Layers3, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productCategories, services } from '../data/catalog';
import { siteConfig } from '../data/site';
import { buildQuickEnquiryMessage, getTelHref } from '../lib/whatsapp';
import { usePageMeta } from '../lib/meta';
import { ButtonLink, Eyebrow, IllustrativeNotice, SectionHeading } from '../components/Primitives';
import { WhatsAppLink } from '../components/WhatsAppLink';

export function AboutPage() {
  usePageMeta('About us', 'Company contact and business address for Syenah Equipment and Rental Services, with editable company story and capabilities sections.', '/about');
  const mobileNumber = String(siteConfig.contact.mobileNumber).trim();
  const phoneHref = getTelHref(mobileNumber);
  const generalWhatsAppMessage = buildQuickEnquiryMessage({ subjectType: 'general', subject: 'General enquiry' });

  return (
    <>
      <section className="about-hero section-dark">
        <div className="container about-hero-inner"><Eyebrow light>About / company overview</Eyebrow><h1>Material handling is never just about the machine.</h1><p>A place for Syenah Equipment and Rental Services to describe its organization, operating model and customer commitments.</p><div className="about-hero-note">Company history, mission and team information can be added when approved.</div></div>
      </section>
      <section className="about-overview section-pad">
        <div className="container about-overview-grid">
          <div><span className="section-overline">Company overview / to be completed</span><h2>A clear view of the work, before the work begins.</h2></div>
          <div className="about-overview-copy"><p>This section is structured for the business to describe its organization, operating model and customer commitments. No company history, experience claim or customer relationship has been invented.</p><p>Replace this working text with approved content that reflects the actual business and the people behind it.</p><IllustrativeNotice compact />
            <div className="company-details-card"><span className="section-overline">Company details / Pune, Maharashtra</span><dl>
              <div><dt><MapPin size={15} aria-hidden="true" /> Business address</dt><dd><address>{siteConfig.contact.address}</address></dd></div>
              <div><dt><Mail size={15} aria-hidden="true" /> Business email</dt><dd><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></dd></div>
              <div><dt><Phone size={15} aria-hidden="true" /> Mobile</dt><dd>{phoneHref ? <a href={phoneHref}>{mobileNumber}</a> : <span>Mobile number to be confirmed</span>}</dd></div>
              <div><dt><FileText size={15} aria-hidden="true" /> GSTIN</dt><dd>{siteConfig.contact.gstin}</dd></div>
            </dl><WhatsAppLink message={generalWhatsAppMessage} label="Ask us on WhatsApp" className="company-details-whatsapp" /></div>
          </div>
        </div>
      </section>
      <section className="about-purpose-section section-light section-pad">
        <div className="container"><SectionHeading eyebrow="Purpose / draft framework" title="Mission, vision and business approach." copy="Draft prompts for approved company language—these are not statements of the business’s confirmed mission or vision." />
          <div className="purpose-cards"><article><Compass size={22} aria-hidden="true" /><span>MISSION / TO BE APPROVED</span><h3>Purpose statement to be supplied.</h3><p>Replace with an approved explanation of who the company serves and the work it exists to do.</p></article><article><CircleDot size={22} aria-hidden="true" /><span>VISION / TO BE APPROVED</span><h3>Future direction to be supplied.</h3><p>Use this space for a realistic, agreed direction—not an unsubstantiated market leadership claim.</p></article><article><Layers3 size={22} aria-hidden="true" /><span>APPROACH / DRAFT</span><h3>Understand the operation first.</h3><p>Working copy: equipment and service discussions should begin with the customer’s task, constraints and context.</p></article></div>
        </div>
      </section>
      <section className="capability-overview section-pad">
        <div className="container capability-overview-grid"><div><Eyebrow>Capabilities / catalogue overview</Eyebrow><h2>Equipment, service and systems.</h2><p>These categories describe the intended content scope for the website. Specific products, service scope and coverage must be confirmed by the business.</p><ButtonLink to="/request-a-quote">Discuss a requirement</ButtonLink></div><div className="capability-stats"><div><span>{String(productCategories.length).padStart(2, '0')}</span><strong>Product categories</strong><Link to="/products">Browse equipment<ArrowUpRight size={14} aria-hidden="true" /></Link></div><div><span>{String(services.length).padStart(2, '0')}</span><strong>Service categories</strong><Link to="/services">Browse services<ArrowUpRight size={14} aria-hidden="true" /></Link></div></div></div>
      </section>
      <section className="about-credentials section-dark section-pad"><div className="container about-credentials-inner"><ShieldCheck size={27} aria-hidden="true" /><div><span className="section-overline">Verified information only</span><h2>Team, certifications and partnerships.</h2><p>Profiles, certifications, manufacturer relationships and other credentials are intentionally omitted until official information is supplied and verified.</p></div><Link to="/contact">Contact the team<ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
      <section className="final-cta-strip"><div className="container final-cta-inner"><div><span className="section-overline">Continue the conversation</span><h2>Explore the equipment and service catalogue.</h2></div><Link className="button button-light" to="/industries">Explore applications<ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
    </>
  );
}
