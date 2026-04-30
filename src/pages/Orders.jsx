import { Link } from 'react-router-dom';
import { Package, CheckCircle, Clock, Truck, MapPin } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import './Orders.css';

const STATUS_ICONS = {
  'Order Placed': CheckCircle,
  Processing: Clock,
  Shipped: Truck,
  'Out for Delivery': MapPin,
  Delivered: CheckCircle,
};

function TrackingBar({ tracking }) {
  const doneCount = tracking.filter((s) => s.done).length;
  const progress = ((doneCount - 1) / (tracking.length - 1)) * 100;

  return (
    <div className="tracking-bar">
      <div className="tracking-progress-bg">
        <div className="tracking-progress-fill" style={{ width: `${Math.max(0, progress)}%` }} />
      </div>
      <div className="tracking-steps-row">
        {tracking.map((step, i) => {
          const Icon = STATUS_ICONS[step.step] || CheckCircle;
          return (
            <div key={i} className={`track-step ${step.done ? 'done' : ''} ${i === doneCount - 1 ? 'current' : ''}`}>
              <div className="track-dot">
                <Icon size={12} />
              </div>
              <span className="track-label">{step.step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Orders() {
  const { orders } = useOrders();

  return (
    <div className="page-wrapper container animate-fade-in">
      <div className="orders-header">
        <h1 className="page-title">
          <Package size={24} className="page-title-icon" />
          My Orders
          {orders.length > 0 && (
            <span className="orders-count">{orders.length} orders</span>
          )}
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <Package size={64} className="empty-package" />
          <h2>No orders yet</h2>
          <p>When you place an order, it will appear here.</p>
          <Link to="/" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-card-header">
                <div className="order-meta">
                  <span className="order-id-label">Order ID</span>
                  <span className="order-id-value">{order.id}</span>
                </div>
                <div className="order-meta">
                  <span className="order-id-label">Placed on</span>
                  <span className="order-id-value">
                    {new Date(order.placedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="order-meta">
                  <span className="order-id-label">Total</span>
                  <span className="order-total">₹{(order.total * 83).toFixed(0)}</span>
                </div>
                <span className="order-status-badge">{order.status}</span>
              </div>

              {/* Tracking */}
              <TrackingBar tracking={order.tracking} />

              {/* Items */}
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} className="order-item-img" />
                    <div className="order-item-info">
                      <p className="order-item-name">{item.name}</p>
                      <p className="order-item-qty">
                        Qty: {item.quantity} × ₹{(item.price * 83).toFixed(0)}
                      </p>
                    </div>
                    <span className="order-item-total">
                      ₹{(item.price * item.quantity * 83).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Address */}
              <div className="order-address">
                <MapPin size={14} />
                <span>
                  {order.address.address}, {order.address.city} — {order.address.pincode}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

