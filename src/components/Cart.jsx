import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MapPin, CheckCircle, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import './Cart.css';

function CheckoutForm({ onSuccess }) {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useOrders();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState(user?.pincode || '');
  const [transactionId, setTransactionId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const order = placeOrder(
        cartItems,
        cartTotal,
        { address, city, pincode },
        transactionId || 'TXN' + Date.now()
      );
      clearCart();
      setIsSubmitting(false);
      onSuccess(order);
    }, 1200);
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h3 className="checkout-section-title">Delivery Address</h3>
      <div className="checkout-fields">
        <div className="input-group">
          <label>Full Address</label>
          <div className="input-with-icon">
            <MapPin size={16} className="input-icon" />
            <input
              className="input-field"
              placeholder="House no, Street, Area"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
        </div>
        <div className="checkout-row">
          <div className="input-group">
            <label>City</label>
            <input
              className="input-field"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Pincode</label>
            <input
              className="input-field"
              placeholder="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              required
              maxLength={6}
            />
          </div>
        </div>
      </div>

      <h3 className="checkout-section-title">Payment</h3>
      <div className="payment-methods">
        {['upi', 'card', 'cod'].map((method) => (
          <label key={method} className={`payment-option ${paymentMethod === method ? 'selected' : ''}`}>
            <input
              type="radio"
              name="payment"
              value={method}
              checked={paymentMethod === method}
              onChange={() => setPaymentMethod(method)}
            />
            <span className="payment-label">
              {method === 'upi' && '📱 UPI / Wallet'}
              {method === 'card' && '💳 Credit / Debit Card'}
              {method === 'cod' && '💵 Cash on Delivery'}
            </span>
          </label>
        ))}
      </div>

      {paymentMethod !== 'cod' && (
        <div className="input-group" style={{ marginTop: '0.75rem' }}>
          <label>Transaction ID</label>
          <input
            className="input-field"
            placeholder="Enter transaction ID"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />
        </div>
      )}

      <div className="checkout-summary">
        <div className="summary-row">
          <span>Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
          <span>₹{(cartTotal * 83).toFixed(0)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span className="free-text">FREE</span>
        </div>
        <div className="summary-row total-row">
          <span>Total</span>
          <span>₹{(cartTotal * 83).toFixed(0)}</span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary place-order-btn" disabled={isSubmitting}>
        {isSubmitting ? <span className="loader-white" /> : <><Package size={18} /> Place Order</>}
      </button>
    </form>
  );
}

function OrderConfirmed({ order, onClose }) {
  return (
    <div className="order-confirmed animate-fade-in">
      <div className="confirmed-icon">
        <CheckCircle size={56} />
      </div>
      <h2>Order Confirmed!</h2>
      <p className="order-id">Order ID: <strong>{order.id}</strong></p>
      <p className="confirmed-msg">
        Your order has been placed successfully. You'll receive it in 3–5 business days.
      </p>

      <div className="order-tracking">
        <h4>Order Tracking</h4>
        <div className="tracking-steps">
          {order.tracking.map((step, i) => (
            <div key={i} className={`tracking-step ${step.done ? 'done' : ''} ${i === 0 ? 'current' : ''}`}>
              <div className="step-dot" />
              {i < order.tracking.length - 1 && <div className="step-line" />}
              <span className="step-label">{step.step}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="order-items-summary">
        <h4>Items Ordered</h4>
        {order.items.map((item) => (
          <div key={item.id} className="confirmed-item">
            <img src={item.image} alt={item.name} />
            <div>
              <p className="item-name">{item.name}</p>
              <p className="item-qty">Qty: {item.quantity} × ₹{(item.price * 83).toFixed(0)}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary" onClick={onClose} style={{ width: '100%', marginTop: '1rem' }}>
        Continue Shopping
      </button>
    </div>
  );
}

export default function Cart() {
  const { isCartOpen, toggleCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const [view, setView] = useState('cart'); // 'cart' | 'checkout' | 'confirmed'
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isCartOpen) return null;

  const handleClose = () => {
    toggleCart();
    setTimeout(() => setView('cart'), 300);
  };

  const handleOrderSuccess = (order) => {
    setConfirmedOrder(order);
    setView('confirmed');
  };

  return (
    <>
      <div className="cart-overlay animate-fade-in" onClick={handleClose} />
      <div className="cart-drawer animate-slide-in">
        <div className="cart-header">
          <div className="cart-title">
            {view === 'cart' && <><ShoppingBag size={20} /> Your Cart ({cartItems.length})</>}
            {view === 'checkout' && <><Package size={20} /> Checkout</>}
            {view === 'confirmed' && <><CheckCircle size={20} /> Order Placed</>}
          </div>
          <button className="btn-icon cart-close-btn" onClick={handleClose} aria-label="Close cart">
            <X size={22} />
          </button>
        </div>

        <div className="cart-body">
          {view === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingBag size={56} className="empty-icon" />
                  <h3>Your cart is empty</h3>
                  <p>Add items to get started</p>
                  <button className="btn btn-primary" onClick={handleClose}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="cart-item-details">
                        <h4 className="cart-item-name">{item.name}</h4>
                        <p className="cart-item-price">₹{(item.price * 83).toFixed(0)}</p>
                        <div className="quantity-controls">
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {view === 'checkout' && (
            <CheckoutForm
              onClose={() => setView('cart')}
              onSuccess={handleOrderSuccess}
            />
          )}

          {view === 'confirmed' && confirmedOrder && (
            <OrderConfirmed order={confirmedOrder} onClose={handleClose} />
          )}
        </div>

        {view === 'cart' && cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span>Total</span>
              <span className="cart-total-price">₹{(cartTotal * 83).toFixed(0)}</span>
            </div>
            <p className="cart-savings">
              You save ₹{(cartTotal * 83 * 0.4).toFixed(0)} on this order!
            </p>
            <button
              className="btn btn-primary checkout-btn"
              onClick={() => setView('checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        )}

        {view === 'checkout' && (
          <button className="back-to-cart-btn" onClick={() => setView('cart')}>
            ← Back to Cart
          </button>
        )}
      </div>
    </>
  );
}

