import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../data/types';
import { SafeImage } from './SafeImage';

export function CategoryCard({ category, index }: { category: ProductCategory; index: number }) {
  return (
    <Link className="category-card" to={`/products?category=${category.id}`}>
      <div className={`category-card-media${category.id === 'articulated-forklift-trucks' ? ' articulated-forklift-image' : ''}`}>
        <SafeImage src={category.image} alt={category.imageAlt} />
        <span className="category-card-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="category-card-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div>
      <div className="category-card-copy">
        <h3>{category.name}</h3>
        <p>{category.description}</p>
      </div>
    </Link>
  );
}
