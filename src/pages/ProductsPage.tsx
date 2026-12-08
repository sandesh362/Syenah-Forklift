import { useMemo } from 'react';
import { ArrowUpRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { productCategories, products } from '../data/catalog';
import { usePageMeta } from '../lib/meta';
import { PageIntro } from '../components/Primitives';
import { ProductCard } from '../components/ProductCard';
import { IllustrativeNotice } from '../components/Primitives';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const powerSource = searchParams.get('power') ?? '';
  const sort = searchParams.get('sort') ?? 'featured';
  usePageMeta('Products', 'Browse illustrative material-handling equipment categories and sample records. Technical values are not verified specifications.', '/products');

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };
  const clearFilters = () => setSearchParams({}, { replace: true });
  const sources = Array.from(new Set(products.map((product) => product.powerSource))).sort((a, b) => a.localeCompare(b));
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const results = products.filter((product) => {
      const categoryName = productCategories.find((item) => item.id === product.categoryId)?.name ?? '';
      const matchesSearch = !normalizedQuery || [product.name, product.model, product.shortDescription, categoryName, ...product.applications]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesSearch && (!category || product.categoryId === category) && (!powerSource || product.powerSource === powerSource);
    });
    return results.sort((a, b) => {
      if (sort === 'name-asc') return a.name.localeCompare(b.name);
      if (sort === 'name-desc') return b.name.localeCompare(a.name);
      return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
    });
  }, [query, category, powerSource, sort]);
  const selectedCategory = productCategories.find((item) => item.id === category);
  const hasFilters = Boolean(query || category || powerSource || sort !== 'featured');

  return (
    <>
      <PageIntro
        eyebrow="Equipment catalogue / 01"
        title="Find the right equipment conversation."
        copy="Browse the equipment categories, compare illustrative sample records and share the requirements that matter to your operation."
        note="This is a development catalogue. Product models, images and specifications are illustrative placeholders, not verified product data."
      />
      <section className="catalogue-section section-pad">
        <div className="container">
          <IllustrativeNotice compact />
          <div className="catalogue-category-nav" aria-label="Browse product categories">
            <span className="catalogue-nav-label">Categories</span>
            <Link className={!category ? 'category-filter-link is-selected' : 'category-filter-link'} to="/products">All equipment <span>{products.length}</span></Link>
            {productCategories.map((item) => (
              <Link className={category === item.id ? 'category-filter-link is-selected' : 'category-filter-link'} key={item.id} to={`/products?category=${item.id}`}>
                {item.name}<span>{products.filter((product) => product.categoryId === item.id).length}</span>
              </Link>
            ))}
          </div>

          <div className="catalogue-toolbar">
            <div className="catalogue-search-wrap">
              <label htmlFor="product-search">Search catalogue</label>
              <div className="search-control"><Search size={18} aria-hidden="true" /><input id="product-search" type="search" value={query} onChange={(event) => update('q', event.target.value)} placeholder="Product, model or application" /></div>
            </div>
            <div className="catalogue-select-wrap">
              <label htmlFor="product-category-filter"><SlidersHorizontal size={14} aria-hidden="true" /> Category</label>
              <select id="product-category-filter" value={category} onChange={(event) => update('category', event.target.value)}>
                <option value="">All categories</option>
                {productCategories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </div>
            <div className="catalogue-select-wrap">
              <label htmlFor="product-power-filter">Power source <span className="illustrative-label">illustrative</span></label>
              <select id="product-power-filter" value={powerSource} onChange={(event) => update('power', event.target.value)}>
                <option value="">All power types</option>
                {sources.map((source) => <option key={source} value={source}>{source}</option>)}
              </select>
            </div>
            <div className="catalogue-select-wrap catalogue-sort-wrap">
              <label htmlFor="product-sort">Sort by</label>
              <select id="product-sort" value={sort} onChange={(event) => update('sort', event.target.value)}>
                <option value="featured">Featured</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
              </select>
            </div>
          </div>

          <div className="catalogue-results-bar" aria-live="polite">
            <p><strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'record' : 'records'}{selectedCategory ? <> in <strong>{selectedCategory.name}</strong></> : ' in catalogue'}</p>
            {hasFilters && <button className="clear-filters" type="button" onClick={clearFilters}><RotateCcw size={14} aria-hidden="true" /> Reset filters</button>}
          </div>
          {hasFilters && <div className="active-filter-list" aria-label="Active catalogue filters">
            <span>Active</span>
            {query && <button type="button" onClick={() => update('q', '')} aria-label="Clear search filter">Search: {query}<X size={12} aria-hidden="true" /></button>}
            {selectedCategory && <button type="button" onClick={() => update('category', '')} aria-label={`Clear ${selectedCategory.name} category filter`}>{selectedCategory.name}<X size={12} aria-hidden="true" /></button>}
            {powerSource && <button type="button" onClick={() => update('power', '')} aria-label={`Clear ${powerSource} power filter`}>Power: {powerSource}<X size={12} aria-hidden="true" /></button>}
            {sort !== 'featured' && <button type="button" onClick={() => update('sort', 'featured')} aria-label="Reset sort order">Sort: {sort === 'name-asc' ? 'A–Z' : 'Z–A'}<X size={12} aria-hidden="true" /></button>}
          </div>}

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => <ProductCard product={product} key={product.id} />)}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state-icon"><Search size={23} aria-hidden="true" /></span>
              <h2>No equipment records match.</h2>
              <p>Try a different search term or clear one or more filters. This sample catalogue can be expanded with approved product data.</p>
              <button className="button button-secondary" type="button" onClick={clearFilters}>Reset filters<RotateCcw size={16} aria-hidden="true" /></button>
            </div>
          )}
          <div className="catalogue-bottom-note"><span>Need help defining a specification?</span><Link to="/request-a-quote">Share your operating requirements<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </>
  );
}
