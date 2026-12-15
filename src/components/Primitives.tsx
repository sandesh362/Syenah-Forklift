import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`eyebrow${light ? ' eyebrow-light' : ''}`}><span className="eyebrow-mark" aria-hidden="true" />{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  action,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  action?: { label: string; to: string };
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <div>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {action && <Link className="text-link section-heading-action" to={action.to}>{action.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  copy,
  note,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  note?: string;
  compact?: boolean;
}) {
  return (
    <section className={`page-intro${compact ? ' page-intro-compact' : ''}`}>
      <div className="container page-intro-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p className="page-intro-copy">{copy}</p>
        {note && <p className="page-intro-note">{note}</p>}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav className="breadcrumbs container" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span className="breadcrumb-item" key={`${item.label}-${index}`}>
          {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
          {item.to && index < items.length - 1
            ? <Link to={item.to}>{item.label}</Link>
            : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
  onClick,
}: {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'outline-light';
  className?: string;
  onClick?: () => void;
}) {
  return <Link className={`button button-${variant} ${className}`} to={to} onClick={onClick}>{children}<ArrowRight size={17} aria-hidden="true" /></Link>;
}

export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return <Link className={`text-link ${className}`} to={to}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

export function IllustrativeNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`illustrative-notice${compact ? ' illustrative-notice-compact' : ''}`}>
      <span className="notice-symbol" aria-hidden="true">i</span>
      <p><strong>Illustrative development content.</strong> Sample model names, technical values and imagery are not verified product data. Confirm all details before specifying or purchasing equipment.</p>
    </aside>
  );
}

export function NumberedLabel({ number, children }: { number: string; children: ReactNode }) {
  return <div className="numbered-label"><span>{number}</span><span>{children}</span></div>;
}
