import { ArrowUpRight, FileCheck2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/meta';
import { normalizedMobileDigits } from '../lib/whatsapp';
import { ButtonLink, Eyebrow, PageIntro } from '../components/Primitives';
import { EnquiryForm } from '../components/EnquiryForm';

export function QuotePage() {
  const whatsappEnabled = Boolean(normalizedMobileDigits());
  const description = whatsappEnabled
    ? 'Describe product, rental, service or customized material-handling requirements and continue with a prefilled WhatsApp draft.'
    : 'Describe product, rental, service or customized material-handling requirements. The company WhatsApp number is pending verification.';
  usePageMeta('Request a quote', description, '/request-a-quote');
  return (
    <>
      <PageIntro eyebrow="Request a quote / enquiry" title="A better brief starts with the real conditions."
        copy={whatsappEnabled ? 'Tell us what you need to move, where the work takes place and what constraints matter. The form creates a prefilled WhatsApp message for you to review and send.' : 'Tell us what you need to move, where the work takes place and what constraints matter. The form validates your details, but will not send them until a verified company mobile number is configured.'}
        note={whatsappEnabled ? 'Submitting opens WhatsApp; the enquiry is delivered only after you tap Send there. This site does not store form submissions.' : 'No message is sent or stored. Until the company number is verified, use the business email shown on the Contact page.'} />
      <section className="quote-page-section section-pad">
        <div className="container quote-page-grid">
          <div className="quote-form-panel">
            <div className="form-panel-heading"><span className="section-overline">Requirements form / {whatsappEnabled ? 'WhatsApp handoff' : 'number pending'}</span><h2>Share your requirements</h2><p>Fields marked with an asterisk are required. Please avoid sensitive personal, financial or security information.</p></div>
            <EnquiryForm />
          </div>
          <aside className="quote-side-panel">
            <div className="quote-side-stamp"><FileCheck2 size={20} aria-hidden="true" /><span>BRIEFING NOTE / 01</span></div>
            <h2>What makes an enquiry useful?</h2>
            <ul><li><span>01</span>What the load is and how it needs to move.</li><li><span>02</span>Where it operates and any space or floor limits.</li><li><span>03</span>Required capacity, lift height or system interfaces—if known.</li><li><span>04</span>Quantity, timeframe and type of support needed.</li></ul>
            <div className="quote-side-security"><ShieldCheck size={17} aria-hidden="true" /><p>{whatsappEnabled ? <><strong>WhatsApp handoff.</strong> Your details are placed in a draft. Review the recipient and message, then send it in WhatsApp to complete the enquiry.</> : <><strong>No automatic submission.</strong> The form does not store or send your details. Add a verified company number before enabling WhatsApp handoff.</>}</p></div>
            <div className="quote-side-links"><span>Need help choosing a route?</span><Link to="/products">Explore equipment<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/services">Browse service areas<ArrowUpRight size={14} aria-hidden="true" /></Link><Link to="/contact">Contact information<ArrowUpRight size={14} aria-hidden="true" /></Link></div>
          </aside>
        </div>
      </section>
      <section className="quote-footer-note section-light"><div className="container"><Eyebrow>Enquiry handoff</Eyebrow><p>{whatsappEnabled ? 'WhatsApp opens with a draft containing the details you entered. Check the recipient and message, then tap Send to complete your enquiry.' : 'The company mobile number is not yet verified, so no WhatsApp draft can open. Your valid form entries stay in your browser and are not sent or stored.'}</p><ButtonLink to="/privacy-policy" variant="secondary">Review privacy notice</ButtonLink></div></section>
    </>
  );
}
