import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { productCategories, services } from '../data/catalog';
import { siteConfig } from '../data/site';

export function Header() {
  const [openMenu, setOpenMenu] = useState<'products' | 'services' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const productActive = location.pathname.startsWith('/products');
  const serviceActive = location.pathname.startsWith('/services');
  const toggleMenu = (menu: 'products' | 'services') => setOpenMenu((current) => current === menu ? null : menu);

  return (
    <header className="site-header" ref={rootRef}>
      <div className="header-inner container">
        <Link className="brand-lockup" to="/" aria-label={`${siteConfig.brandName} home`}>
          <span className="brand-mark" aria-hidden="true">{siteConfig.logoLabel}</span>
          <span className="brand-name-block">
            <span className="brand-name">{siteConfig.brandName}</span>
            <span className="brand-tagline">{siteConfig.tagline}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Home</NavLink>
          <button className={`nav-link nav-menu-trigger${productActive ? ' is-active' : ''}`} type="button" aria-expanded={openMenu === 'products'} aria-controls="products-mega-menu" onClick={() => toggleMenu('products')}>
            Products <ChevronDown size={14} aria-hidden="true" />
          </button>
          <button className={`nav-link nav-menu-trigger${serviceActive ? ' is-active' : ''}`} type="button" aria-expanded={openMenu === 'services'} aria-controls={openMenu === 'services' ? 'services-mega-menu' : undefined} onClick={() => toggleMenu('services')}>
            Services <ChevronDown size={14} aria-hidden="true" />
          </button>
          <NavLink to="/industries" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Industries</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>About Us</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>Contact</NavLink>
        </nav>

        <Link className="header-quote button button-primary" to="/request-a-quote">Request a Quote<ArrowUpRight size={16} aria-hidden="true" /></Link>
        <button className="mobile-menu-toggle" type="button" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((value) => !value)}>
          {mobileOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>

      {openMenu && (
        <div className="mega-menu" id={openMenu === 'products' ? 'products-mega-menu' : 'services-mega-menu'}>
          <div className="container mega-menu-inner">
            <div className="mega-menu-lead">
              <span className="mega-menu-kicker">Browse {openMenu}</span>
              <h2>{openMenu === 'products' ? 'Equipment for each movement.' : 'Support beyond the first delivery.'}</h2>
              <Link className="mega-all-link" to={openMenu === 'products' ? '/products' : '/services'}>
                View all {openMenu}<ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mega-menu-links">
              {(openMenu === 'products' ? productCategories : services).map((item, index) => (
                <Link key={item.id} to={openMenu === 'products' ? `/products?category=${item.id}` : `/services/${item.slug}`}>
                  <span className="mega-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{item.name}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-navigation" id="mobile-navigation">
          <nav aria-label="Mobile navigation" className="mobile-navigation-content">
            <NavLink to="/" end className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}>Home</NavLink>
            <details className="mobile-nav-group">
              <summary>Products <ChevronDown size={17} aria-hidden="true" /></summary>
              <Link to="/products" className="mobile-sub-link mobile-all-link">All products <ArrowUpRight size={14} aria-hidden="true" /></Link>
              {productCategories.map((category, index) => <Link className="mobile-sub-link" key={category.id} to={`/products?category=${category.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{category.name}</Link>)}
            </details>
            <details className="mobile-nav-group">
              <summary>Services <ChevronDown size={17} aria-hidden="true" /></summary>
              <Link to="/services" className="mobile-sub-link mobile-all-link">All services <ArrowUpRight size={14} aria-hidden="true" /></Link>
              {services.map((service, index) => <Link className="mobile-sub-link" key={service.id} to={`/services/${service.slug}`}><span>{String(index + 1).padStart(2, '0')}</span>{service.name}</Link>)}
            </details>
            <NavLink to="/industries" className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}>Industries & Applications</NavLink>
            <NavLink to="/about" className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}>About Us</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `mobile-nav-link${isActive ? ' is-active' : ''}`}>Contact</NavLink>
            <Link className="button button-primary mobile-quote" to="/request-a-quote">Request a Quote<ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}
