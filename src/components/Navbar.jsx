import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Heart, User, MapPin, Mic, Camera, Search,
  X, Package, LogOut, ChevronDown, HelpCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { navCategories } from '../data/mockData';
import './Navbar.css';

export default function Navbar({ onSearch, searchQuery }) {
  const { user, logout, updatePincode } = useAuth();
  const { cartCount, toggleCart } = useCart();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();

  const [query, setQuery] = useState(searchQuery || '');
  const [isListening, setIsListening] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showImageSearch, setShowImageSearch] = useState(false);
  const [imageSearchResult, setImageSearchResult] = useState(null);
  const [pincode, setPincode] = useState(user?.pincode || '110001');
  const [pincodeInput, setPincodeInput] = useState(user?.pincode || '110001');
  const [activeCategory, setActiveCategory] = useState('all');

  const profileRef = useRef(null);
  const imageInputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Close profile menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);


  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
    if (query.trim()) navigate(`/?search=${encodeURIComponent(query.trim())}`);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice search is not supported in your browser. Try Chrome.');
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      if (onSearch) onSearch(transcript);
      navigate(`/?search=${encodeURIComponent(transcript)}`);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleImageSearch = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageSearchResult(ev.target.result);
      setShowImageSearch(true);
      // Simulate image search — find clothes category
      setTimeout(() => {
        navigate('/category/clothes');
        setShowImageSearch(false);
        setImageSearchResult(null);
      }, 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleLocationUpdate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          updatePincode(pincodeInput);
          setPincode(pincodeInput);
          setShowLocationModal(false);
        },
        () => {
          updatePincode(pincodeInput);
          setPincode(pincodeInput);
          setShowLocationModal(false);
        }
      );
    } else {
      updatePincode(pincodeInput);
      setPincode(pincodeInput);
      setShowLocationModal(false);
    }
  };

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') navigate('/');
    else navigate(`/category/${catId}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        {/* Top bar */}
        <div className="navbar-top">
          <div className="navbar-container">
            {/* Logo */}
            <Link to="/" className="brand">
              <span className="brand-s">S</span>
              <span className="brand-rest">hoptera</span>
            </Link>

            {/* Location */}
            <button className="location-btn" onClick={() => setShowLocationModal(true)}>
              <MapPin size={16} className="location-icon" />
              <div className="location-text">
                <span className="deliver-to">Deliver to</span>
                <span className="pincode">{pincode}</span>
              </div>
              <ChevronDown size={14} />
            </button>

            {/* Search Bar */}
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-bar">
                <Search size={18} className="search-icon-left" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search for dresses, tops, shoes..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search products"
                />
                <div className="search-actions">
                  <button
                    type="button"
                    className={`search-action-btn ${isListening ? 'listening' : ''}`}
                    onClick={handleVoiceSearch}
                    title="Voice search"
                    aria-label="Voice search"
                  >
                    <Mic size={18} />
                    {isListening && <span className="listening-pulse" />}
                  </button>
                  <button
                    type="button"
                    className="search-action-btn"
                    onClick={() => imageInputRef.current?.click()}
                    title="Image search"
                    aria-label="Image search"
                  >
                    <Camera size={18} />
                  </button>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageSearch}
                  />
                </div>
                <button type="submit" className="search-submit">
                  Search
                </button>
              </div>
            </form>

            {/* Right Icons */}
            <div className="nav-icons">
              {/* Profile */}
              <div className="profile-wrapper" ref={profileRef}>
                <button
                  className="nav-icon-btn profile-btn"
                  onClick={() => setShowProfileMenu(p => !p)}
                  aria-label="Profile menu"
                >
                  <div className="avatar">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div className="profile-label">
                    <span className="profile-hello">Hello, {user?.name?.split(' ')[0] || 'User'}</span>
                    <span className="profile-account">Account <ChevronDown size={12} /></span>
                  </div>
                </button>

                {showProfileMenu && (
                  <div className="profile-dropdown animate-fade-in">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">{user?.name?.[0]?.toUpperCase()}</div>
                      <div>
                        <div className="dropdown-name">{user?.name}</div>
                        <div className="dropdown-email">{user?.email}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/profile" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                      <User size={16} /> My Details
                    </Link>
                    <Link to="/orders" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                      <Package size={16} /> My Orders
                    </Link>
                    <Link to="/wishlist" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                      <Heart size={16} /> Wishlist
                    </Link>
                    <Link to="/help" className="dropdown-item" onClick={() => setShowProfileMenu(false)}>
                      <HelpCircle size={16} /> Help Center
                    </Link>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item logout-item" onClick={handleLogout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
                <div className="icon-wrapper">
                  <Heart size={22} />
                  {wishlistItems.length > 0 && (
                    <span className="icon-badge">{wishlistItems.length}</span>
                  )}
                </div>
                <span className="icon-label">Wishlist</span>
              </Link>

              {/* Cart */}
              <button className="nav-icon-btn" onClick={toggleCart} aria-label="Cart">
                <div className="icon-wrapper">
                  <ShoppingCart size={22} />
                  {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
                </div>
                <span className="icon-label">Cart</span>
              </button>

              {/* Orders */}
              <Link to="/orders" className="nav-icon-btn" aria-label="My Orders">
                <div className="icon-wrapper">
                  <Package size={22} />
                </div>
                <span className="icon-label">Orders</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Category Nav */}
        <div className="navbar-categories">
          <div className="navbar-container">
            <div className="categories-nav">
              {navCategories.map((cat) => (
                <button
                  key={cat.id}
                  className={`cat-nav-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="modal-overlay" onClick={() => setShowLocationModal(false)}>
          <div className="modal-box animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3><MapPin size={18} /> Delivery Location</h3>
              <button className="modal-close" onClick={() => setShowLocationModal(false)}>
                <X size={20} />
              </button>
            </div>
            <p className="modal-desc">Enter your pincode to see delivery options</p>
            <div className="modal-input-row">
              <input
                type="text"
                className="input-field"
                placeholder="Enter pincode"
                value={pincodeInput}
                onChange={(e) => setPincodeInput(e.target.value)}
                maxLength={6}
              />
              <button className="btn btn-primary" onClick={handleLocationUpdate}>
                Apply
              </button>
            </div>
            <button className="use-location-btn" onClick={handleLocationUpdate}>
              <MapPin size={16} /> Use my current location
            </button>
          </div>
        </div>
      )}

      {/* Image Search Modal */}
      {showImageSearch && (
        <div className="modal-overlay">
          <div className="modal-box image-search-modal animate-fade-in">
            <div className="modal-header">
              <h3><Camera size={18} /> Image Search</h3>
            </div>
            {imageSearchResult && (
              <img src={imageSearchResult} alt="Searching..." className="image-preview" />
            )}
            <div className="image-search-status">
              <span className="loader-pink" />
              Finding similar products...
            </div>
          </div>
        </div>
      )}
    </>
  );
}

