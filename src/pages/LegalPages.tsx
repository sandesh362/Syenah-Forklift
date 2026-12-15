import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { usePageMeta } from '../lib/meta';
import { getPageSeo } from '../lib/seo';
import { normalizedMobileDigits } from '../lib/whatsapp';
import { Eyebrow } from '../components/Primitives';

function LegalLayout({ title, description, children, path }: { title: string; description: string; children: ReactNode; path: string }) {
  usePageMeta(getPageSeo(path));
  return <><section className="legal-hero section-dark"><div className="container"><Eyebrow light>Starter document / requires legal review</Eyebrow><h1>{title}</h1><p>{description}</p><span>Last reviewed: not yet reviewed</span></div></section><article className="legal-content section-pad"><div className="container legal-content-inner">{children}<Link className="text-link legal-back-link" to="/contact"><ArrowUpRight size={15} aria-hidden="true" />Questions about this draft? Contact the business</Link></div></article></>;
}

export function PrivacyPage() {
  const whatsappEnabled = Boolean(normalizedMobileDigits());
  return <LegalLayout title="Privacy policy" description="Editable starter text. The legal data controller, lawful bases, retention periods and jurisdiction-specific terms require confirmation and legal review." path="/privacy-policy">
    <div className="legal-notice"><strong>Important:</strong> This page is an editable starter document, not legal advice, and has not been legally reviewed. Confirm the responsible legal entity and replace or approve all policy terms before publication.</div>
    <h2>1. Who is responsible?</h2><p>This website is operated under the business name <strong>{siteConfig.brandName}</strong>. The legal data controller and registration details must be confirmed by the business. For a privacy question, contact <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.</p>
    <h2>2. Information in enquiry forms</h2><p>If you complete a quote or contact form, the site validates your entries in your browser. {whatsappEnabled ? 'When you continue, the entries are used to create a prefilled WhatsApp Click to Chat draft. It may include your name, business email, phone number, company, location, selected product or service, and requirements. The website does not store form submissions. The message is not delivered until you review it and choose Send in WhatsApp.' : 'A verified company mobile number has not been configured, so no WhatsApp draft can open yet. Valid form entries are not sent or stored.'}</p>
    <h2>3. WhatsApp and third-party processing</h2><p>{whatsappEnabled ? 'Following a WhatsApp link opens WhatsApp or WhatsApp Web, operated by Meta, subject to that service’s own terms and privacy practices. If you choose Send, WhatsApp and the recipient process the message outside this website. Review the recipient and message before sending.' : 'WhatsApp links are inactive until a verified company mobile number is configured. Once enabled, WhatsApp or WhatsApp Web is operated by Meta and subject to that service’s own terms and privacy practices.'} Do not include sensitive information in the form.</p>
    <h2>4. Purposes and lawful bases</h2><p>The business should document the purposes and applicable lawful bases for using enquiry information, including responding to requests, before launch. This starter text does not determine the correct basis for any jurisdiction.</p>
    <h2>5. Retention, security and sharing</h2><p>The website does not persist form entries. WhatsApp’s handling and retention are governed by its own service. The business must document any information it receives, internal access controls, retention periods, processors, hosting locations and any applicable transfer safeguards.</p>
    <h2>6. Your rights and choices</h2><p>Insert the rights and request process applicable to the jurisdictions where the business operates, along with the correct supervisory authority information. Contact the business at <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> for privacy-related questions.</p>
    <h2>7. Cookies and analytics</h2><p>Document any cookies, analytics, advertising tools or other tracking technologies only after they are selected, configured and reviewed. This starter page does not claim that a consent banner or compliance mechanism is present.</p>
    <h2>8. Business contact details</h2><p>{siteConfig.brandName}<br />{siteConfig.contact.address}<br />Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
    <h2>9. Updates</h2><p>Add the effective date, change process and approved privacy contact before publication.</p>
  </LegalLayout>;
}

export function TermsPage() {
  const whatsappEnabled = Boolean(normalizedMobileDigits());
  return <LegalLayout title="Terms of use" description="Editable starter terms for review. Confirm the legal entity, applicable law and service conditions before publication." path="/terms">
    <div className="legal-notice"><strong>Important:</strong> This page is an editable starter and has not been legally reviewed. It does not create an offer, service commitment or contract.</div>
    <h2>1. Website owner and scope</h2><p>This website is presented under the business name <strong>{siteConfig.brandName}</strong>. The legal entity, registration information, applicable law and final terms must be supplied and approved by the business.</p>
    <h2>2. Illustrative catalogue information</h2><p>Sample models, technical values, generated imagery, service descriptions and application examples are illustrative placeholders. They are not verified engineering specifications, quotations, availability statements or recommendations. Confirm requirements, suitability, scope and terms directly with the business before making a decision.</p>
    <h2>3. No prices or availability</h2><p>This catalogue does not publish prices, inventory, delivery commitments or warranty terms. No purchase, rental or service contract is formed by browsing this website or opening a WhatsApp draft.</p>
    <h2>4. WhatsApp enquiry links</h2><p>{whatsappEnabled ? 'Forms and product or service enquiry links can open a prefilled WhatsApp Click to Chat draft. You must review the recipient and content and choose Send in WhatsApp. Opening a draft does not itself submit an enquiry or create a business commitment. WhatsApp is a third-party service governed by its own terms.' : 'WhatsApp enquiry links remain inactive until a verified company mobile number is configured. When enabled, the visitor must review the recipient and content and choose Send in WhatsApp. Opening a draft does not itself submit an enquiry or create a business commitment.'}</p>
    <h2>5. Permitted use</h2><p>Replace this section with approved rules for access and permitted use after legal and operational review.</p>
    <h2>6. Intellectual property</h2><p>Insert the actual ownership and permitted-use terms for brand assets, content, photography, software and third-party materials. Generated images in this development site are illustrative and are not company or manufacturer photographs.</p>
    <h2>7. Liability and governing law</h2><p>Insert only legally approved provisions that apply to the confirmed company and jurisdictions. This template does not determine governing law or limit any rights that cannot lawfully be limited.</p>
    <h2>8. Contact and updates</h2><p>{siteConfig.brandName}<br />{siteConfig.contact.address}<br /><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
  </LegalLayout>;
}
