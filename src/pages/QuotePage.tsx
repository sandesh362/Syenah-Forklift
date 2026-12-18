import { ArrowUpRight, FileCheck2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/meta';
import { getPageSeo } from '../lib/seo';
import { normalizedMobileDigits } from '../lib/whatsapp';
import { ButtonLink, Eyebrow, PageIntro } from '../components/Primitives';
import { EnquiryForm } from '../components/EnquiryForm';

export function QuotePage() {
  const whatsappEnabled = Boolean(normalizedMobileDigits());
  usePageMeta(getPageSeo('/request-a-quote'));
  return (
    <>
      <PageIntro eyebrow="Request a quote / enquiry" title="A better brief starts with the real conditions."
        copy="Tell us what you need to move, where the work takes place and what constraints matter. Submit the form by email, or open a prefilled WhatsApp message to review and send separately."
        note={whatsappEnabled ? 'Submit sends your enquiry by email. WhatsApp opens a draft that is delivered only after you tap Send there.' : 'Submit sends your enquiry by email. WhatsApp will be available after the company number is verified.'} />
      <section className="quote-page-section section-pad">
        <div className="container quote-page-grid">
          <div className="quote-form-panel">
            <div className="form-panel-heading"><span className="section-overline">Requirements form / email submission</span><h2>Share your requirements</h2><p>Fields marked with an asterisk are required. Please avoid sensitive personal, financial or security information.</p></div>
            <EnquiryForm />
          </div>
          <aside className="quote-side-panel">
            <div className="quote-side-stamp"><FileCheck2 size={20} aria-hidden="true" /><span>BRIEFING NOTE / 01</span></div>
            <h2>What makes an enquiry useful?</h2>
            <ul><li><span>01</span>What the load is and how it needs to move.</li><li><span>02</span>Where it operates and any space or floor limits.</li><li><span>03</span>Required capacity, lift height or system interfaces—if known.</li><li><span>04</span>Quantity, timeframe and type of support needed.</li></ul>
            <div className="quote-side-security"><ShieldCheck size={17} aria-hidden="true" /><p>{whatsappEnabled ? <><strong>Email or WhatsApp.</strong> Submit sends the enquiry by email. WhatsApp places the details in a draft that you must review and send separately.</> : <><strong>Email submission.</strong> Submit sends the enquiry by email. Add a verified company number to enable WhatsApp handoff.</>}</p></div>
            <div className="quote-side-links"><span>Need help choosing a route?</span><Link to="/products">Explore equipment<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/services">Browse service areas<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/contact">Contact information<ArrowUpRight size={14} aria-hidden="true" /></Link></div>
          </aside>
        </div>
      </section>
      <section className="quote-footer-note section-light"><div className="container"><Eyebrow>Enquiry options</Eyebrow><p>{whatsappEnabled ? 'Submit sends your details to Syenah by email. WhatsApp opens a draft containing the details you entered; check it and tap Send to complete that separate enquiry.' : 'Submit sends your details to Syenah by email. The company mobile number is not yet verified, so no WhatsApp draft can open.'}</p><ButtonLink to="/privacy-policy" variant="secondary">Review privacy notice</ButtonLink></div></section>
    </>
  );
}
