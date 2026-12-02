import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckIcon } from '../components/common/Icons';

const VerifyEmailPage = () => {
  const { user, verifyOTP, resendOTP } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || user?.email || '';
  const initialDevOtp = location.state?.devOtp || '';

  const [otp, setOtp] = useState(initialDevOtp);
  const [digits, setDigits] = useState(() => Array.from({ length: 6 }, (_, i) => initialDevOtp[i] || ''));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setError('Please enter the complete 6-digit verification code.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await verifyOTP(email, otp);
      setSuccessMsg('Your Gmail address has been verified successfully! 🎉');
      setTimeout(() => {
        navigate('/shop');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Invalid or expired OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setError('');
    setSuccessMsg('');
    try {
      const res = await resendOTP(email);
      setSuccessMsg('A new 6-digit verification code has been dispatched.');
      if (res.devOtp) setOtp(res.devOtp);
      setTimer(30);
      setCanResend(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not resend OTP');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12" style={{ background: 'linear-gradient(to bottom, #2d1057, #1a0b2e, #0f2e2a)' }}>
      <div className="max-w-md w-full border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>
        
        {/* Envelope Icon */}
        <div className="w-16 h-16 text-[#F9A8D4] rounded-full flex items-center justify-center mx-auto text-2xl shadow-sm" style={{ background: 'rgba(249,168,212,0.14)', border: '1px solid rgba(249,168,212,0.28)' }}>
          📧
        </div>

        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">
            Verify Your Gmail
          </h1>
          <p className="text-xs text-white/55 mt-2">
            We have sent a 6-digit verification code to:
          </p>
          <p className="font-bold text-sm text-[#F9A8D4] mt-0.5">{email || 'your email'}</p>
        </div>

        {error && (
          <div className="border border-red-500/40 text-red-300 text-xs p-3 rounded-xl font-medium" style={{ background: 'rgba(239,68,68,0.12)' }}>
            {error}
          </div>
        )}

        {successMsg && (
          <div className="border border-emerald-500/35 text-emerald-300 text-xs p-3 rounded-xl font-medium flex items-center justify-center gap-1.5" style={{ background: 'rgba(16,185,129,0.14)' }}>
            <CheckIcon className="w-4 h-4 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-white/60 mb-2">
              Enter 6-Digit Code
            </label>
            <div className="flex justify-center gap-2">
              {digits.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  autoFocus={index === 0}
                  value={digit}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(-1);
                    const next = [...digits];
                    next[index] = value;
                    setDigits(next);
                    setOtp(next.join(''));
                    if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
                  }}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                    if (pasted) {
                      setDigits(Array.from({ length: 6 }, (_, i) => pasted[i] || ''));
                      setOtp(pasted);
                    }
                  }}
                  className="w-11 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-xl text-white border border-white/20 outline-none focus:ring-2 focus:ring-[#C084FC]"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full text-black py-3.5 rounded-full font-black text-sm hover:brightness-110 transition active:scale-95 disabled:opacity-50 shadow-xl" style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
          >
            {loading ? 'Verifying Code...' : 'Verify Email & Continue'}
          </button>
        </form>

        <div className="pt-2 text-xs text-white/60 flex items-center justify-center gap-2">
          <span>Didn't receive code?</span>
          {canResend ? (
            <button
              onClick={handleResend}
              className="font-bold text-[#F9A8D4] hover:underline"
            >
              Resend OTP
            </button>
          ) : (
            <span className="font-semibold text-white/40">Resend in {timer}s</span>
          )}
        </div>

        <div className="border-t border-white/15 pt-4">
          <Link to="/shop" className="text-xs text-white/60 hover:text-[#F9A8D4] transition">
            Skip for now & browse store →
          </Link>
        </div>

      </div>
    </div>
  );
};

export default VerifyEmailPage;
