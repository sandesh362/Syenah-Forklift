import { ArrowUpRight, Clock3, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { usePageMeta } from '../lib/meta';
import { getTelHref, buildQuickEnquiryMessage } from '../lib/whatsapp';
import { ButtonLink, Eyebrow, PageIntro } from '../components/Primitives';
import { EnquiryForm } from '../components/EnquiryForm';
import { WhatsAppLink } from '../components/WhatsAppLink';

export function ContactPage() {
  const mobileNumber = String(siteConfig.contact.mobileNumber).trim();
  const phoneHref = getTelHref(mobileNumber);
  const generalWhatsAppMessage = buildQuickEnquiryMessage({ subjectType: 'general', subject: 'General enquiry' });
  const contactDescription = phoneHref
    ? 'Contact Syenah Equipment and Rental Services by email or mobile. Forms open a prefilled WhatsApp draft for you to review and send.'
    : 'Business address, email and GSTIN for Syenah Equipment and Rental Services. The mobile number is pending verification.';
  const introCopy = phoneHref
    ? 'Contact Syenah Equipment and Rental Services by email or mobile. Forms prepare a WhatsApp draft for you to review and send.'
    : 'Contact Syenah Equipment and Rental Services by email. Mobile and WhatsApp contact details will be enabled after the verified company number is supplied.';
  usePageMeta('Contact', contactDescription, '/contact');

  return (
    <>
      <PageIntro eyebrow="Contact / Pune, Maharashtra" title="Tell us what you’re working through." copy={introCopy} />
      <section className="contact-page-section section-pad">
        <div className="container contact-page-grid">
          <div className="contact-info-panel">
            <Eyebrow>Company contact / Pune</Eyebrow>
            <h2>Reach the Syenah team.</h2>
            <p>{phoneHref ? 'Use the business email or mobile number below. WhatsApp enquiries open as a draft for you to review before sending.' : 'Use the business email below. The company mobile number has not been verified, so no phone or WhatsApp link is active yet.'}</p>
            <div className="contact-detail-list">
              <div><span className="contact-detail-icon"><Mail size={17} aria-hidden="true" /></span><div><strong>Email</strong><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></div></div>
              <div><span className="contact-detail-icon"><Phone size={17} aria-hidden="true" /></span><div><strong>Mobile</strong>{phoneHref ? <a href={phoneHref}>{mobileNumber}</a> : <span>Mobile number to be confirmed</span>}</div></div>
              <div><span className="contact-detail-icon"><MapPin size={17} aria-hidden="true" /></span><div><strong>Business address</strong><span>{siteConfig.contact.address}</span></div></div>
              <div><span className="contact-detail-icon"><FileText size={17} aria-hidden="true" /></span><div><strong>GSTIN</strong><span>{siteConfig.contact.gstin}</span></div></div>
              <div><span className="contact-detail-icon"><Clock3 size={17} aria-hidden="true" /></span><div><strong>Business hours</strong><span>{siteConfig.contact.businessHours}</span></div></div>
            </div>
            <p className="map-placeholder-note">The business address is listed above. An embedded map is omitted until a map provider is selected.</p>
            <div className="contact-quick-links"><Link to="/products">Browse products<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/services">Explore services<ArrowUpRight size={14} aria-hidden="true" /></Link><WhatsAppLink message={generalWhatsAppMessage} label="WhatsApp us" className="contact-whatsapp-link" /></div>
          </div>
          <div className="contact-form-panel"><div className="form-panel-heading"><span className="section-overline">General enquiry / validated form</span><h2>Prepare a message</h2><p>{phoneHref ? 'Complete the fields, then review and send your message in WhatsApp.' : 'Complete the fields to prepare an enquiry. Your details are not sent until a verified company mobile number is configured.'}</p></div><EnquiryForm mode="contact" /></div>
        </div>
      </section>
      <section className="contact-help-strip section-light"><div className="container contact-help-inner"><div><span className="section-overline">Need a product or service quote?</span><h2>Use the dedicated requirements form.</h2></div><ButtonLink to="/request-a-quote">Request a quote</ButtonLink></div></section>
    </>
  );
}
