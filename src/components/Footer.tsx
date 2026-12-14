import { ArrowUpRight, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { buildQuickEnquiryMessage, getTelHref } from '../lib/whatsapp';
import { WhatsAppLink } from './WhatsAppLink';

export function Footer() {
  const mobileNumber = String(siteConfig.contact.mobileNumber).trim();
  const phoneHref = getTelHref(mobileNumber);
  const generalWhatsAppMessage = buildQuickEnquiryMessage({ subjectType: 'general', subject: 'General enquiry' });

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Link className="brand-lockup footer-brand-lockup" to="/" aria-label={`${siteConfig.brandName} home`}>
            <span className="brand-mark" aria-hidden="true">{siteConfig.logoLabel}</span>
            <span className="brand-name-block"><span className="brand-name">{siteConfig.brandName}</span><span className="brand-tagline">{siteConfig.tagline}</span></span>
          </Link>
          <p className="footer-brand-copy">Material-handling equipment and rental enquiries for business operations. Sample product specifications on this site are illustrative and require confirmation.</p>
          <Link className="footer-cta-link" to="/request-a-quote">Start a conversation<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <nav className="footer-navigation-column" aria-label="Footer navigation">
          <h2>Explore</h2>
          <div className="footer-navigation-links">
            <Link to="/products">Products catalogue</Link>
            <Link to="/services">Services</Link>
            <Link to="/industries">Industries & applications</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/request-a-quote">Request a quote</Link>
            {siteConfig.legalLinks.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
          </div>
        </nav>
        <div className="footer-link-column footer-contact-column">
          <h2>Company contact</h2>
          <p className="footer-contact-item"><MapPin size={16} aria-hidden="true" /><span>{siteConfig.contact.address}</span></p>
          <p className="footer-contact-item"><Mail size={16} aria-hidden="true" /><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a></p>
          <p className="footer-contact-item"><Phone size={16} aria-hidden="true" />{phoneHref ? <a href={phoneHref}>{mobileNumber}</a> : <span>Mobile number to be confirmed</span>}</p>
          <p className="footer-contact-item"><FileText size={16} aria-hidden="true" /><span>GSTIN: {siteConfig.contact.gstin}</span></p>
          <WhatsAppLink message={generalWhatsAppMessage} label="Chat on WhatsApp" className="footer-whatsapp-link" />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {siteConfig.brandName}</span>
          <span>GSTIN {siteConfig.contact.gstin} · Pune, Maharashtra</span>
          <span>Product specifications shown are illustrative until verified.</span>
        </div>
      </div>
    </footer>
  );
}
