import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Package, Heart, HelpCircle, LogOut, Edit2, Save, X, MapPin, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import './Profile.css';

export default function Profile() {
  const { user, logout, updatePincode } = useAuth();
  const { orders } = useOrders();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [pincode, setPincode] = useState(user?.pincode || '110001');
  const [activeTab, setActiveTab] = useState('details');

  const handleSave = () => {
    updatePincode(pincode);
    setEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const tabs = [
    { id: 'details', label: 'My Details', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'help', label: 'Help Center', icon: HelpCircle },
  ];

  return (
    <div className="page-wrapper container animate-fade-in">
      <div className="profile-layout">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="profile-big-avatar">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <h2 className="profile-display-name">{user?.name}</h2>
            <p className="profile-display-email">{user?.email}</p>
          </div>

          <nav className="profile-nav">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`profile-nav-item ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
            <Link to="/wishlist" className="profile-nav-item">
              <Heart size={18} />
              Wishlist
              {wishlistItems.length > 0 && (
                <span className="nav-badge">{wishlistItems.length}</span>
              )}
            </Link>
            <button className="profile-nav-item logout-nav" onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </nav>
        </aside>

        {/* Content */}
        <div className="profile-content">
          {activeTab === 'details' && (
            <div className="profile-details animate-fade-in">
              <div className="content-header">
                <h2>My Details</h2>
                {!editing ? (
                  <button className="edit-btn" onClick={() => setEditing(true)}>
                    <Edit2 size={16} /> Edit
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button className="save-btn" onClick={handleSave}>
                      <Save size={16} /> Save
                    </button>
                    <button className="cancel-btn" onClick={() => setEditing(false)}>
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="details-grid">
                <div className="detail-item">
                  <label><User size={14} /> Full Name</label>
                  <p>{user?.name}</p>
                </div>
                <div className="detail-item">
                  <label><Mail size={14} /> Email Address</label>
                  <p>{user?.email}</p>
                </div>
                <div className="detail-item">
                  <label><MapPin size={14} /> Delivery Pincode</label>
                  {editing ? (
                    <input
                      className="input-field detail-input"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      maxLength={6}
                      placeholder="Enter pincode"
                    />
                  ) : (
                    <p>{user?.pincode || pincode}</p>
                  )}
                </div>
              </div>

              <div className="stats-row">
                <div className="stat-card">
                  <span className="stat-value">{orders.length}</span>
                  <span className="stat-label">Orders</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">{wishlistItems.length}</span>
                  <span className="stat-label">Wishlist</span>
                </div>
                <div className="stat-card">
                  <span className="stat-value">
                    ₹{orders.reduce((s, o) => s + o.total * 83, 0).toFixed(0)}
                  </span>
                  <span className="stat-label">Total Spent</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="animate-fade-in">
              <div className="content-header">
                <h2>My Orders</h2>
                <Link to="/orders" className="view-all-link">View All →</Link>
              </div>
              {orders.length === 0 ? (
                <div className="empty-tab">
                  <Package size={48} />
                  <p>No orders yet. Start shopping!</p>
                  <Link to="/" className="btn btn-primary">Shop Now</Link>
                </div>
              ) : (
                <div className="mini-orders">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="mini-order">
                      <div className="mini-order-imgs">
                        {order.items.slice(0, 3).map((item) => (
                          <img key={item.id} src={item.image} alt={item.name} />
                        ))}
                      </div>
                      <div className="mini-order-info">
                        <p className="mini-order-id">{order.id}</p>
                        <p className="mini-order-date">
                          {new Date(order.placedAt).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="mini-order-right">
                        <span className="mini-order-total">₹{(order.total * 83).toFixed(0)}</span>
                        <span className="mini-order-status">{order.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'help' && (
            <div className="help-section animate-fade-in">
              <div className="content-header">
                <h2>Help Center</h2>
              </div>
              <div className="help-topics">
                {[
                  { q: 'How do I track my order?', a: 'Go to My Orders to see real-time tracking for all your orders.' },
                  { q: 'What is the return policy?', a: 'We offer 30-day hassle-free returns on all products.' },
                  { q: 'How long does delivery take?', a: 'Standard delivery takes 3–5 business days. Express delivery is available at checkout.' },
                  { q: 'How do I cancel an order?', a: 'Orders can be cancelled within 24 hours of placement from the My Orders page.' },
                  { q: 'Is my payment information secure?', a: 'Yes, all payments are encrypted and processed securely.' },
                  { q: 'How do I use voice search?', a: 'Click the microphone icon in the search bar and speak your query.' },
                  { q: 'How does image search work?', a: 'Click the camera icon in the search bar and upload a photo to find similar products.' },
                ].map((item, i) => (
                  <details key={i} className="help-item">
                    <summary className="help-question">{item.q}</summary>
                    <p className="help-answer">{item.a}</p>
                  </details>
                ))}
              </div>
              <div className="help-contact">
                <h3>Still need help?</h3>
                <p>Contact our support team at <strong>support@shoptera.com</strong></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

