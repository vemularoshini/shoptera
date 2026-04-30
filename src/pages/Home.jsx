import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { categories, products, extraProducts, banners, highlightCategories } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import './Home.css';

const allProducts = [...products, ...extraProducts];

function BannerSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + banners.length) % banners.length);
  const next = () => setCurrent((c) => (c + 1) % banners.length);

  return (
    <div className="banner-slider">
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          className={`banner-slide ${i === current ? 'active' : ''}`}
          style={{ background: banner.gradient }}
        >
          <div className="banner-content">
            <span className="banner-badge">{banner.badge}</span>
            <h2 className="banner-title">{banner.title}</h2>
            <p className="banner-subtitle">{banner.subtitle}</p>
            <Link to={`/category/${banner.categoryId}`} className="banner-cta">
              {banner.cta} →
            </Link>
          </div>
          <div className="banner-decoration">
            <div className="banner-circle c1" />
            <div className="banner-circle c2" />
            <div className="banner-circle c3" />
          </div>
        </div>
      ))}

      <button className="banner-nav prev" onClick={prev} aria-label="Previous banner">
        <ChevronLeft size={20} />
      </button>
      <button className="banner-nav next" onClick={next} aria-label="Next banner">
        <ChevronRight size={20} />
      </button>

      <div className="banner-dots">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`banner-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to banner ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function CategoryHighlights() {
  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">Shop by Category</h2>
        <Link to="/category/clothes" className="section-link">View All →</Link>
      </div>
      <div className="highlights-grid">
        {highlightCategories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="highlight-card"
            style={{ '--card-bg': cat.color }}
          >
            <span className="highlight-emoji">{cat.emoji}</span>
            <span className="highlight-name">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProductSection({ title, icon: Icon, products: items, viewAllLink }) {
  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">
          {Icon && <Icon size={20} className="section-icon" />}
          {title}
        </h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="section-link">View All →</Link>
        )}
      </div>
      <div className="products-scroll">
        {items.map((product) => (
          <div key={product.id} className="product-scroll-item">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

function SearchResults({ query }) {
  const results = allProducts.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.categoryId.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">
          Search results for "<em>{query}</em>"
          <span className="result-count"> — {results.length} items</span>
        </h2>
      </div>
      {results.length === 0 ? (
        <div className="no-results">
          <p>No products found for "{query}". Try a different search.</p>
        </div>
      ) : (
        <div className="grid-container">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function Home() {
  const location = useLocation();
  const { recentlyViewed } = useRecentlyViewed();

  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search') || '';

  // Trending: top-rated products
  const trending = allProducts
    .filter((p) => p.rating >= 4.5)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  // Women's fashion picks
  const womensPicks = allProducts
    .filter((p) => p.categoryId === 'clothes')
    .slice(0, 8);

  // Recommended: stable shuffle using product ids as seed
  const recommended = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => (a.id * 7 + b.id * 3) % 11 - 5)
      .slice(0, 8);
  }, []);

  if (searchQuery) {
    return (
      <div className="page-wrapper container animate-fade-in">
        <SearchResults query={searchQuery} />
      </div>
    );
  }

  return (
    <div className="home-page animate-fade-in">
      {/* Banner */}
      <div className="container">
        <BannerSlider />
      </div>

      {/* Category Highlights */}
      <div className="container">
        <CategoryHighlights />
      </div>

      {/* Trending */}
      <div className="container">
        <ProductSection
          title="Trending Now"
          icon={TrendingUp}
          products={trending}
          viewAllLink="/category/clothes"
        />
      </div>

      {/* Women's Fashion */}
      <div className="container">
        <ProductSection
          title="Women's Fashion Picks"
          icon={Sparkles}
          products={womensPicks}
          viewAllLink="/category/clothes"
        />
      </div>

      {/* All Categories Grid */}
      <div className="container">
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">All Categories</h2>
          </div>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                to={`/category/${category.id}`}
                key={category.id}
                className="category-card"
              >
                <div className="category-image-wrap">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="category-image"
                    loading="lazy"
                  />
                </div>
                <span className="category-name">{category.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Recommended */}
      <div className="container">
        <ProductSection
          title="Recommended for You"
          icon={Sparkles}
          products={recommended}
        />
      </div>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <div className="container">
          <ProductSection
            title="Recently Viewed"
            icon={Clock}
            products={recentlyViewed.slice(0, 8)}
          />
        </div>
      )}
    </div>
  );
}

