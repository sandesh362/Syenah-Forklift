import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/meta';

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.', undefined, true);
  return (
    <section className="not-found-page">
      <div className="container not-found-inner">
        <span className="not-found-icon"><Compass size={25} aria-hidden="true" /></span>
        <p className="section-overline">404 / Route not found</p>
        <h1>This route is off the floor plan.</h1>
        <p>The link may have changed, or the page may not exist in this sample catalogue. Head back to a working section.</p>
        <div className="not-found-actions"><Link className="button button-primary" to="/"><ArrowLeft size={16} aria-hidden="true" />Back to home</Link><Link className="text-link" to="/products">Browse products<ArrowLeft size={15} className="arrow-flip" aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
