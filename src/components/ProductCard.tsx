import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategory } from '../data/catalog';
import type { Product } from '../data/types';
import { SafeImage } from './SafeImage';

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const specifications = product.specifications.slice(0, 2);
  return (
    <article className="product-card">
      <Link className="product-card-image" to={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <SafeImage src={product.images[0]?.src ?? category?.image ?? ''} alt={product.images[0]?.alt ?? category?.imageAlt ?? product.name} />
        <span className="image-index">{product.isIllustrative ? 'SAMPLE RECORD' : 'EQUIPMENT'}</span>
        <span className="image-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-card-content">
        <div className="product-card-meta"><span>{category?.name ?? 'Equipment'}</span><span className="model-tag">{product.model}</span></div>
        <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.shortDescription}</p>
        <dl className="product-spec-snippet">
          {specifications.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
        </dl>
        <div className="product-card-actions">
          <Link className="text-link" to={`/products/${product.slug}`}>View details<ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link className="quote-icon-link" to={`/request-a-quote?type=product&category=${product.categoryId}&model=${encodeURIComponent(product.model)}`} aria-label={`Request a quote for ${product.name}`}>Enquire<ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
