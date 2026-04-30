import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, AlertCircle, Eye, EyeOff, User, ArrowLeft, CheckCircle } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, signup, forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        await login(email, password);
        navigate('/');
      } else if (mode === 'signup') {
        await signup(name, email, password);
        navigate('/');
      } else if (mode === 'forgot') {
        const res = await forgotPassword(email);
        setSuccess(res.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-bg">
        <div className="bg-blob blob-1" />
        <div className="bg-blob blob-2" />
        <div className="bg-blob blob-3" />
      </div>

      <div className="login-split">
        {/* Left branding panel */}
        <div className="login-brand-panel">
          <div className="brand-content">
            <div className="brand-logo">
              <span className="brand-s">S</span>hoptera
            </div>
            <p className="brand-tagline">Your style, your story.</p>
            <div className="brand-features">
              <div className="brand-feature">✨ Curated Women's Fashion</div>
              <div className="brand-feature">🚀 Fast Delivery Across India</div>
              <div className="brand-feature">💎 Premium Quality Brands</div>
              <div className="brand-feature">🔒 Secure & Easy Checkout</div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-form-panel">
          <div className="login-card animate-fade-in">
            {mode !== 'login' && (
              <button className="back-btn" onClick={() => { setMode('login'); setError(''); setSuccess(''); }}>
                <ArrowLeft size={18} /> Back to Login
              </button>
            )}

            <div className="login-header">
              <h1>
                {mode === 'login' && 'Welcome Back'}
                {mode === 'signup' && 'Create Account'}
                {mode === 'forgot' && 'Reset Password'}
              </h1>
              <p>
                {mode === 'login' && 'Sign in to your Shoptera account'}
                {mode === 'signup' && 'Join Shoptera and start shopping'}
                {mode === 'forgot' && "We'll send you a reset link"}
              </p>
            </div>

            {error && (
              <div className="alert alert-error">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="alert alert-success">
                <CheckCircle size={16} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              {mode === 'signup' && (
                <div className="input-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-with-icon">
                    <User size={18} className="input-icon" />
                    <input
                      id="name"
                      type="text"
                      className="input-field"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />
                  <input
                    id="email"
                    type="email"
                    className="input-field"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div className="input-group">
                  <div className="label-row">
                    <label htmlFor="password">Password</label>
                    {mode === 'login' && (
                      <button type="button" className="forgot-link" onClick={() => { setMode('forgot'); setError(''); }}>
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="input-with-icon">
                    <Lock size={18} className="input-icon" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      className="input-field"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(p => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary login-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="loader" />
                ) : (
                  <>
                    <LogIn size={18} />
                    {mode === 'login' && 'Sign In'}
                    {mode === 'signup' && 'Create Account'}
                    {mode === 'forgot' && 'Send Reset Link'}
                  </>
                )}
              </button>
            </form>

            {mode === 'login' && (
              <p className="auth-switch">
                New to Shoptera?{' '}
                <button className="link-btn" onClick={() => { setMode('signup'); setError(''); }}>
                  Create an account
                </button>
              </p>
            )}
            {mode === 'signup' && (
              <p className="auth-switch">
                Already have an account?{' '}
                <button className="link-btn" onClick={() => { setMode('login'); setError(''); }}>
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

