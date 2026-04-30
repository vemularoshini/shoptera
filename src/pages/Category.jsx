import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, SlidersHorizontal, X, ChevronDown, ChevronUp } from 'lucide-react';
import { products, categories, extraProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import './Category.css';

const allProducts = [...products, ...extraProducts];

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
];

function FilterPanel({ filters, onChange, onReset }) {
  const [openSections, setOpenSections] = useState({ price: true, rating: true });

  const toggle = (key) => setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="filter-reset-btn" onClick={onReset}>
          Clear All
        </button>
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <button className="filter-section-title" onClick={() => toggle('price')}>
          <span>Price Range</span>
          {openSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.price && (
          <div className="filter-content">
            <div className="price-range-labels">
              <span>₹{(filters.minPrice * 83).toFixed(0)}</span>
              <span>₹{(filters.maxPrice * 83).toFixed(0)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={500}
              step={5}
              value={filters.maxPrice}
              onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
              className="price-slider"
              aria-label="Maximum price"
            />
            <div className="price-presets">
              {[50, 100, 200, 500].map((p) => (
                <button
                  key={p}
                  className={`price-preset ${filters.maxPrice === p ? 'active' : ''}`}
                  onClick={() => onChange({ maxPrice: p })}
                >
                  Under ₹{p * 83}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="filter-section">
        <button className="filter-section-title" onClick={() => toggle('rating')}>
          <span>Customer Rating</span>
          {openSections.rating ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.rating && (
          <div className="filter-content">
            {[4, 3, 2].map((r) => (
              <label key={r} className="rating-filter-option">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.minRating === r}
                  onChange={() => onChange({ minRating: filters.minRating === r ? 0 : r })}
                />
                <span className="stars-display">
                  {'★'.repeat(r)}{'☆'.repeat(5 - r)}
                </span>
                <span>& above</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default function Category() {
  const { categoryId } = useParams();

  const category = categories.find((c) => c.id === categoryId);
  const rawProducts = allProducts.filter((p) => p.categoryId === categoryId);

  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ minPrice: 0, maxPrice: 500, minRating: 0 });

  const handleFilterChange = (update) => {
    setFilters((f) => ({ ...f, ...update }));
  };

  const handleFilterReset = () => {
    setFilters({ minPrice: 0, maxPrice: 500, minRating: 0 });
  };

  const filteredProducts = useMemo(() => {
    let result = rawProducts.filter(
      (p) =>
        p.price >= filters.minPrice &&
        p.price <= filters.maxPrice &&
        p.rating >= filters.minRating
    );

    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result = [...result].sort((a, b) => b.id - a.id);
        break;
      default:
        result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [rawProducts, filters, sortBy]);

  if (!category) {
    return (
      <div className="page-wrapper container animate-fade-in not-found">
        <h2>Category Not Found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="category-page animate-fade-in">
      <div className="container">
        {/* Header */}
        <div className="category-page-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} /> Back
          </Link>
          <div className="category-title-block">
            <h1 className="category-page-title">{category.name}</h1>
            <p className="category-page-count">{filteredProducts.length} products</p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="category-toolbar">
          <button
            className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters((s) => !s)}
          >
            <SlidersHorizontal size={16} />
            Filters
            {(filters.minRating > 0 || filters.maxPrice < 500) && (
              <span className="filter-active-dot" />
            )}
          </button>

          <div className="sort-wrapper">
            <span className="sort-label">Sort by:</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(filters.minRating > 0 || filters.maxPrice < 500) && (
          <div className="active-filters">
            {filters.minRating > 0 && (
              <span className="active-filter-tag">
                {filters.minRating}★ & above
                <button onClick={() => handleFilterChange({ minRating: 0 })}>
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.maxPrice < 500 && (
              <span className="active-filter-tag">
                Under ₹{filters.maxPrice * 83}
                <button onClick={() => handleFilterChange({ maxPrice: 500 })}>
                  <X size={12} />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Main Layout */}
        <div className={`category-layout ${showFilters ? 'with-filters' : ''}`}>
          {showFilters && (
            <FilterPanel
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleFilterReset}
            />
          )}

          <div className="category-products">
            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <h3>No products match your filters</h3>
                <p>Try adjusting or clearing your filters.</p>
                <button className="btn btn-primary" onClick={handleFilterReset}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

