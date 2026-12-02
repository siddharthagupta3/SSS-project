import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (password !== confirmPassword) return setError('Passwords do not match');
    if (password.length < 8 || !/\d/.test(password)) return setError('Password must be at least 8 characters and include at least one number');
    setLoading(true);
    try {
      await resetPassword(email, otp, password, confirmPassword);
      setSuccess('Password updated. Please log in again.');
      setTimeout(() => navigate('/login', { replace: true }), 900);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12" style={{ background: 'linear-gradient(to bottom, #2d1057, #1a0b2e, #0f2e2a)' }}>
      <div className="max-w-md w-full rounded-3xl p-8 shadow-2xl space-y-5" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(249,168,212,0.2)', backdropFilter: 'blur(12px)' }}>
        <h1 className="text-2xl font-black uppercase text-center text-white">Reset password</h1>
        {error && <div className="border border-red-500/40 text-red-300 text-xs p-3 rounded-xl" style={{ background: 'rgba(239,68,68,0.12)' }}>{error}</div>}
        {success && <div className="border border-emerald-500/35 text-emerald-300 text-xs p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.14)' }}>{success}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full text-sm text-white placeholder-white/40 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[#C084FC]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }} />
          <input type="text" inputMode="numeric" required maxLength={6} placeholder="6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} className="w-full text-center tracking-[10px] text-lg py-3 rounded-xl outline-none focus:ring-2 focus:ring-[#C084FC] text-white placeholder-white/40" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(249,168,212,0.25)' }} />
          <input type="password" required placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full text-sm text-white placeholder-white/40 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[#C084FC]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }} />
          <input type="password" required placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full text-sm text-white placeholder-white/40 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-[#C084FC]" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }} />
          <button disabled={loading || otp.length !== 6} className="w-full text-black py-3.5 rounded-full font-black text-sm disabled:opacity-50 hover:brightness-110 transition" style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}>{loading ? 'Updating...' : 'Update password'}</button>
        </form>
        <p className="text-center text-xs"><Link to="/login" className="font-bold hover:underline text-[#F9A8D4]">Back to login</Link></p>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
