import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { usePageMeta } from '../lib/meta';
import { ButtonLink, Eyebrow, PageIntro } from '../components/Primitives';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  usePageMeta('Contact', 'Contact information is a replaceable placeholder. Use the enquiry form only after its submission service is connected.', '/contact');
  return (
    <>
      <PageIntro eyebrow="Contact / start a conversation" title="Tell us what you’re working through." copy="Share the requirement, the equipment involved and the location. The form is a front-end preview until a secure enquiry service is connected." />
      <section className="contact-page-section section-pad">
        <div className="container contact-page-grid">
          <div className="contact-info-panel">
            <Eyebrow>Contact details / pending</Eyebrow>
            <h2>We’ll make it easier to reach the right person.</h2>
            <p>Official business contact details have not been provided. Replace the placeholders below after the company information is approved.</p>
            <div className="contact-detail-list">
              <div><span className="contact-detail-icon"><Mail size={17} aria-hidden="true" /></span><div><strong>Email</strong><span>{siteConfig.contact.email || 'Business email to be confirmed'}</span></div></div>
              <div><span className="contact-detail-icon"><Phone size={17} aria-hidden="true" /></span><div><strong>Phone</strong><span>{siteConfig.contact.phone || 'Business phone to be confirmed'}</span></div></div>
              <div><span className="contact-detail-icon"><MapPin size={17} aria-hidden="true" /></span><div><strong>Address / service locations</strong><span>{siteConfig.contact.address || 'Business address and service locations to be confirmed'}</span></div></div>
              <div><span className="contact-detail-icon"><Clock3 size={17} aria-hidden="true" /></span><div><strong>Business hours</strong><span>{siteConfig.contact.businessHours}</span></div></div>
            </div>
            <p className="map-placeholder-note">Map integration is intentionally omitted until a verified business location is available.</p>
            <div className="contact-quick-links"><Link to="/products">Browse products<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/services">Explore services<ArrowUpRight size={14} aria-hidden="true" /></Link></div>
          </div>
          <div className="contact-form-panel"><div className="form-panel-heading"><span className="section-overline">General enquiry</span><h2>Send a message</h2><p>Required fields help give a future response team enough context.</p></div><EnquiryForm mode="contact" /></div>
        </div>
      </section>
      <section className="contact-help-strip section-light"><div className="container contact-help-inner"><div><span className="section-overline">Need a product or service quote?</span><h2>Use the dedicated requirements form.</h2></div><ButtonLink to="/request-a-quote">Request a quote</ButtonLink></div></section>
    </>
  );
}
