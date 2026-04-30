import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import './ProductCard.css';

function StarRating({ rating }) {
  return (
    <div className="star-rating" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          className={star <= Math.round(rating) ? 'star filled' : 'star'}
        />
      ))}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addRecentlyViewed } = useRecentlyViewed();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    addRecentlyViewed(product);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleCardClick = () => {
    addRecentlyViewed(product);
  };

  // Calculate a fake original price for discount display
  const originalPrice = (product.price * 1.4).toFixed(2);
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div className="product-card animate-fade-in" onClick={handleCardClick}>
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <button
          className={`wishlist-btn ${wishlisted ? 'wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={wishlisted ? '#800020' : 'none'} />
        </button>
        {discount > 0 && (
          <span className="discount-badge">{discount}% OFF</span>
        )}
      </div>

      <div className="product-content">
        <h3 className="product-title" title={product.name}>{product.name}</h3>
        <StarRating rating={product.rating} />
        <div className="product-pricing">
          <span className="product-price">₹{(product.price * 83).toFixed(0)}</span>
          <span className="product-original">₹{(originalPrice * 83).toFixed(0)}</span>
          <span className="product-discount">{discount}% off</span>
        </div>
        <p className="free-delivery">Free delivery</p>
        <button
          className="btn btn-primary add-to-cart-btn"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

