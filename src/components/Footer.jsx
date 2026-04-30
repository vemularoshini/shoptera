import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, CreditCard, Shield, Truck, RotateCcw } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  Company: [
    { label: 'About Us', to: '/profile' },
    { label: 'Careers', to: '/' },
    { label: 'Press & Media', to: '/' },
    { label: 'Sustainability', to: '/' },
    { label: 'Investor Relations', to: '/' },
  ],
  'Customer Service': [
    { label: 'Help Center', to: '/help' },
    { label: 'Track My Order', to: '/orders' },
    { label: 'Returns & Exchanges', to: '/' },
    { label: 'Size Guide', to: '/' },
    { label: 'Gift Cards', to: '/' },
  ],
  Shop: [
    { label: "Women's Fashion", to: '/category/clothes' },
    { label: 'Footwear', to: '/category/footwear' },
    { label: 'Jewellery', to: '/category/jewellery' },
    { label: 'Bags & Purses', to: '/category/bags' },
    { label: 'Beauty & Skincare', to: '/category/makeup' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
    { label: 'Cookie Policy', to: '/' },
    { label: 'Accessibility', to: '/' },
  ],
};

const trustBadges = [
  { icon: Truck,      label: 'Free Delivery',   sub: 'On orders above ₹499' },
  { icon: RotateCcw,  label: '30-Day Returns',  sub: 'Hassle-free returns' },
  { icon: Shield,     label: 'Secure Payments', sub: '100% encrypted' },
  { icon: CreditCard, label: 'Easy EMI',        sub: 'No-cost EMI available' },
];

const socials = [
  { name: 'instagram', label: 'Instagram',   href: 'https://instagram.com' },
  { name: 'facebook',  label: 'Facebook',    href: 'https://facebook.com' },
  { name: 'twitter',   label: 'Twitter / X', href: 'https://twitter.com' },
  { name: 'youtube',   label: 'YouTube',     href: 'https://youtube.com' },
];

// Inline SVG social icons — avoids lucide version compatibility issues
function SocialIcon({ name }) {
  if (name === 'instagram') return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" width="17" height="17">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
  if (name === 'facebook') return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
  if (name === 'twitter') return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  if (name === 'youtube') return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
  return null;
}

export default function Footer() {
  return (
    <footer className="footer">

      {/* ── Trust Badges ── */}
      <div className="footer-trust">
        <div className="container">
          <div className="trust-grid">
            {trustBadges.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="trust-item">
                <div className="trust-icon-wrap">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="trust-label">{label}</p>
                  <p className="trust-sub">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">

            {/* Brand + Contact Column */}
            <div className="footer-brand-col">
              <Link to="/" className="footer-logo">
                <span className="footer-logo-s">S</span>hoptera
              </Link>

              <p className="footer-tagline">
                Your style, your story. Shoptera brings you the finest in women's fashion,
                beauty, and lifestyle — curated with love, delivered with care.
              </p>

              <p className="footer-about">
                Founded in 2024, Shoptera is India's fastest-growing fashion destination
                for the modern woman. We partner with 500+ brands to bring you over
                1 lakh styles across clothing, footwear, jewellery, and beauty.
              </p>

              <div className="footer-contact">
                <div className="contact-item">
                  <MapPin size={15} />
                  <span>
                    42, Fashion Street, Koramangala,<br />
                    Bengaluru, Karnataka — 560034
                  </span>
                </div>
                <div className="contact-item">
                  <Phone size={15} />
                  <a href="tel:+918045678900" className="contact-link">+91 80 4567 8900</a>
                </div>
                <div className="contact-item">
                  <Mail size={15} />
                  <a href="mailto:support@shoptera.com" className="contact-link">
                    support@shoptera.com
                  </a>
                </div>
              </div>

              <div className="footer-socials">
                {socials.map(({ name, label, href }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label={label}
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className="footer-link-col">
                <h4 className="footer-col-heading">{heading}</h4>
                <ul className="footer-link-list">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      <Link to={to} className="footer-link">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <div className="newsletter-text">
              <h4>Stay in the loop</h4>
              <p>Get exclusive deals, new arrivals, and style tips straight to your inbox.</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                aria-label="Email for newsletter"
                required
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              © {new Date().getFullYear()} Shoptera Pvt. Ltd. All rights reserved.
            </p>
            <div className="footer-payment-icons">
              <span className="payment-chip">Visa</span>
              <span className="payment-chip">Mastercard</span>
              <span className="payment-chip">UPI</span>
              <span className="payment-chip">Paytm</span>
              <span className="payment-chip">GPay</span>
              <span className="payment-chip">COD</span>
            </div>
            <p className="footer-made">Made with ♥ in India</p>
          </div>
        </div>
      </div>

    </footer>
  );
}
