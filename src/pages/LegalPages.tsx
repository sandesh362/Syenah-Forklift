import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { usePageMeta } from '../lib/meta';
import { Eyebrow } from '../components/Primitives';

function LegalLayout({ title, description, children, path }: { title: string; description: string; children: ReactNode; path: string }) {
  usePageMeta(title, description, path);
  return <><section className="legal-hero section-dark"><div className="container"><Eyebrow light>Starter document / requires legal review</Eyebrow><h1>{title}</h1><p>{description}</p><span>Last reviewed: not yet reviewed</span></div></section><article className="legal-content section-pad"><div className="container legal-content-inner">{children}<Link className="text-link legal-back-link" to="/contact"><ArrowUpRight size={15} aria-hidden="true" />Questions about this draft? Contact the business</Link></div></article></>;
}

export function PrivacyPage() {
  return <LegalLayout title="Privacy policy" description="Editable starter text only. The responsible company, privacy contact, processing purposes and retention periods must be confirmed before publication." path="/privacy-policy">
    <div className="legal-notice"><strong>Important:</strong> This page is a template for review. It is not legal advice and has not been legally reviewed. Replace all placeholders with accurate information about the actual data controller and its practices.</div>
    <h2>1. Who is responsible?</h2><p>The data controller for this website is <strong>[insert approved legal entity name and registered details]</strong>. The placeholder brand “{siteConfig.brandName}” is not a confirmed legal identity. Privacy questions should be directed to <strong>[insert approved privacy contact]</strong>.</p>
    <h2>2. What information may be collected?</h2><p>If a live enquiry service is connected, it may process details submitted in a form, such as name, business contact information, company, location and the requirements supplied. The actual fields and purposes must be documented before the form is enabled. This preview does not transmit or store form submissions.</p>
    <h2>3. Why is information used?</h2><p>Describe the specific, approved purposes and lawful bases for processing here, including responding to enquiries and any optional communications. Do not enable additional uses without an appropriate review and notice.</p>
    <h2>4. Sharing, processors and international transfers</h2><p>List actual service providers, hosting locations, processors, sharing arrangements and transfer safeguards. No provider or transfer is represented by this starter text.</p>
    <h2>5. Retention and security</h2><p>Set and publish retention periods based on the real operational process. Describe the safeguards used by the production systems without overstating their effectiveness. The production enquiry system is not connected in this preview.</p>
    <h2>6. Your rights and choices</h2><p>Explain applicable rights, how to exercise them and how requests are handled for the jurisdictions in which the business operates. Insert the correct supervisory authority information where required.</p>
    <h2>7. Cookies and analytics</h2><p>Document any cookies, analytics, advertising tools or other tracking technologies only after they are selected, configured and reviewed. This starter page does not claim that a consent banner or compliance mechanism is present.</p>
    <h2>8. Updates and contact</h2><p>Insert the effective date, change process and approved contact route. Business email and address are currently to be confirmed.</p>
  </LegalLayout>;
}

export function TermsPage() {
  return <LegalLayout title="Terms of use" description="Editable starter terms for review. Company identity, applicable law and service conditions must be supplied and approved before publication." path="/terms">
    <div className="legal-notice"><strong>Important:</strong> This page is an editable starter and has not been legally reviewed. It does not create an offer, service commitment or contract.</div>
    <h2>1. Website owner and scope</h2><p>This website is a development placeholder for <strong>[insert confirmed legal entity, registration details and contact information]</strong>. “{siteConfig.brandName}” is a replaceable working name, not a confirmed legal entity. Applicable terms must be approved for the business and its operating jurisdictions.</p>
    <h2>2. Illustrative catalogue information</h2><p>Sample models, technical values, imagery, service descriptions and application examples are placeholders. They are not verified engineering specifications, quotations, availability statements or recommendations. Confirm all requirements, specifications, suitability, terms and scope directly with the business before making a decision.</p>
    <h2>3. No prices or availability</h2><p>This catalogue does not publish prices, inventory, delivery commitments or warranty terms. No purchase, rental or service contract is formed through browsing this preview.</p>
    <h2>4. Permitted use</h2><p>Replace this section with approved rules for access and permitted use. Include restrictions only after legal and operational review.</p>
    <h2>5. Intellectual property</h2><p>Insert the actual ownership and permitted-use terms for brand assets, content, photography, software and third-party materials. Generated images in this development placeholder are illustrative and are not company or manufacturer photographs.</p>
    <h2>6. Third-party services and availability</h2><p>Explain any actual external services, site availability limitations and link practices. No third-party integrations are configured in this preview.</p>
    <h2>7. Liability and governing law</h2><p>Insert only legally approved provisions that apply to the confirmed company and jurisdictions. This template does not determine governing law or limit any rights that cannot lawfully be limited.</p>
    <h2>8. Contact and updates</h2><p>Add the approved legal contact, effective date and process for revising the terms.</p>
  </LegalLayout>;
}
