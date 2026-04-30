import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (item) => {
    addToCart(item);
    toggleWishlist(item);
  };

  return (
    <div className="page-wrapper container animate-fade-in">
      <div className="wishlist-header">
        <h1 className="page-title">
          <Heart size={24} className="page-title-icon" />
          My Wishlist
          {wishlistItems.length > 0 && (
            <span className="wishlist-count">{wishlistItems.length} items</span>
          )}
        </h1>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <Heart size={64} className="empty-heart" />
          <h2>Your wishlist is empty</h2>
          <p>Save items you love to your wishlist and shop them later.</p>
          <Link to="/" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-card">
              <div className="wishlist-image-wrap">
                <img src={item.image} alt={item.name} className="wishlist-image" loading="lazy" />
                <button
                  className="wishlist-remove-btn"
                  onClick={() => toggleWishlist(item)}
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="wishlist-info">
                <h3 className="wishlist-name">{item.name}</h3>
                <div className="wishlist-pricing">
                  <span className="wishlist-price">₹{(item.price * 83).toFixed(0)}</span>
                  <span className="wishlist-original">₹{(item.price * 83 * 1.4).toFixed(0)}</span>
                </div>
                <button
                  className="btn btn-primary wishlist-cart-btn"
                  onClick={() => handleMoveToCart(item)}
                >
                  <ShoppingCart size={16} />
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

