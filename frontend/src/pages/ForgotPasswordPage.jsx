import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      await forgotPassword(email);
      setMessage('If an account exists for this email, a password reset code has been sent.');
      setTimeout(() => navigate('/reset-password', { state: { email: email.trim().toLowerCase() } }), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not process request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12" style={{ background: 'linear-gradient(to bottom, #2d1057, #1a0b2e, #0f2e2a)' }}>
      <div className="max-w-md w-full rounded-3xl p-8 shadow-2xl space-y-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(249,168,212,0.2)', backdropFilter: 'blur(12px)' }}>
        <h1 className="text-2xl font-black uppercase text-center text-white">Forgot password</h1>
        {error && <div className="border border-red-500/40 text-red-300 text-xs p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.12)' }}>{error}</div>}
        {message && <div className="border border-emerald-500/35 text-emerald-300 text-xs p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.14)' }}>{message}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1 text-white/80">Email address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full text-sm text-white placeholder-white/40 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[#C084FC]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }} />
          </div>
          <button disabled={loading} className="w-full text-black py-3.5 rounded-full font-black text-sm disabled:opacity-50 hover:brightness-110 transition" style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}>{loading ? 'Sending...' : 'Send reset code'}</button>
        </form>
        <p className="text-center text-xs"><Link to="/login" className="font-bold hover:underline text-[#F9A8D4]">Back to login</Link></p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
