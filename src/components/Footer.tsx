import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productCategories, services } from '../data/catalog';
import { siteConfig } from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Link className="brand-lockup footer-brand-lockup" to="/" aria-label={`${siteConfig.brandName} home`}>
            <span className="brand-mark" aria-hidden="true">{siteConfig.logoLabel}</span>
            <span className="brand-name-block"><span className="brand-name">{siteConfig.brandName}</span><span className="brand-tagline">{siteConfig.tagline}</span></span>
          </Link>
          <p className="footer-brand-copy">A working identity for a material-handling business. This brand and the content throughout this site are placeholders pending approval.</p>
          <Link className="footer-cta-link" to="/request-a-quote">Start a conversation<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="footer-link-column">
          <h2>Products</h2>
          <ul>{productCategories.map((category) => <li key={category.id}><Link to={`/products?category=${category.id}`}>{category.name}</Link></li>)}</ul>
        </div>
        <div className="footer-link-column">
          <h2>Services</h2>
          <ul>{services.map((service) => <li key={service.id}><Link to={`/services/${service.slug}`}>{service.name}</Link></li>)}</ul>
        </div>
        <div className="footer-link-column footer-contact-column">
          <h2>Get in touch</h2>
          <p className="footer-contact-placeholder"><MapPin size={16} aria-hidden="true" /> Business location to be confirmed</p>
          <Link to="/contact">Contact page<ArrowUpRight size={14} aria-hidden="true" /></Link>
          <div className="footer-subnav">
            <Link to="/about">About us</Link>
            <Link to="/industries">Industries & applications</Link>
            {siteConfig.legalLinks.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {siteConfig.brandName}. Working placeholder identity.</span>
          <span>Company information and sample content require approval before publication.</span>
        </div>
      </div>
    </footer>
  );
}
