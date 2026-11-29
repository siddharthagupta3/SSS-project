import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleSubscribe = async (event) => {
    event.preventDefault();
    setNewsletterMessage('');
    setNewsletterLoading(true);
    try {
      const res = await api.post('/newsletter/subscribe', { email });
      setNewsletterMessage(res.data.message);
      setEmail('');
    } catch (error) {
      setNewsletterMessage(error.response?.data?.message || 'Unable to subscribe');
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <footer className="mt-20" style={{ background: 'linear-gradient(to bottom, #1a0b2e 0%, #0d2318 100%)', borderTop: '1px solid rgba(192,132,252,0.15)' }}>
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-12">
        <div className="relative rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl" style={{ background: 'rgba(10,5,20,0.8)', border: '1px solid rgba(249,168,212,0.2)' }}>
          <div className="max-w-md">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              STAY UP TO DATE ABOUT OUR LATEST OFFERS
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="text-sm px-5 py-3 rounded-full outline-none w-full sm:w-72 text-white placeholder-white/40"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            />
            <button
              type="submit"
              disabled={newsletterLoading}
              className="font-semibold text-sm px-6 py-3 rounded-full transition disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)', color: '#000' }}
            >
              {newsletterLoading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {newsletterMessage && (
            <p className="w-full text-center text-xs font-semibold md:absolute md:bottom-5 md:left-0" style={{ color: '#F9A8D4' }}>
              {newsletterMessage}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          <div className="col-span-2">
            <h4 className="text-2xl font-black uppercase tracking-tighter text-white">SHOP.CO</h4>
            <p className="mt-4 text-sm max-w-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              We have clothes that suits your style and which you're proud to wear. From men to women and streetwear enthusiasts.
            </p>
            <div className="mt-4 flex gap-4 text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span>💳 Razorpay Protected</span>
              <span>🔒 256-Bit SSL Encrypted</span>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Company</h5>
            <ul className="mt-4 space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li><Link to="/info/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/info/features" className="hover:text-white">Features</Link></li>
              <li><Link to="/info/works" className="hover:text-white">Works</Link></li>
              <li><Link to="/info/career" className="hover:text-white">Career</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Help</h5>
            <ul className="mt-4 space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li><Link to="/info/customer-support" className="hover:text-white">Customer Support</Link></li>
              <li><Link to="/info/delivery-details" className="hover:text-white">Delivery Details</Link></li>
              <li><Link to="/info/terms-conditions" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="/info/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">FAQ</h5>
            <ul className="mt-4 space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <li><Link to="/info/account" className="hover:text-white">Account</Link></li>
              <li><Link to="/info/manage-deliveries" className="hover:text-white">Manage Deliveries</Link></li>
              <li><Link to="/info/orders" className="hover:text-white">Orders</Link></li>
              <li><Link to="/info/payments" className="hover:text-white">Payments</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4" style={{ borderTop: '1px solid rgba(192,132,252,0.15)', color: 'rgba(255,255,255,0.5)' }}>
          <p>© {new Date().getFullYear()} SHOP.CO. All Rights Reserved. <Link to="/developer" className="hover:text-white underline">Built by Siddhartha Gupta</Link>.</p>
          <div className="flex gap-3 font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>
            <span>Visa</span>
            <span>Mastercard</span>
            <span>UPI</span>
            <span>RuPay</span>
            <span>NetBanking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
