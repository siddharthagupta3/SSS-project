import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  SearchIcon,
  ShoppingBagIcon,
  UserIcon,
  MenuIcon,
  CloseIcon,
  CheckIcon,
  HeartIcon,
} from './Icons';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const profileImage = user?.photoURL || user?.picture || user?.avatar || user?.profilePhoto || '';
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const [keyword, setKeyword] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(keyword.trim())}`);
      setKeyword('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  return (
    <header
      className="sticky top-0 z-50 w-full max-w-[100vw] overflow-visible"
      style={{
        background: 'rgba(18, 7, 36, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(192, 132, 252, 0.18)',
      }}
    >
      {/* Moving Announcement Ticker — visible on both mobile and desktop */}
      <div
        className="text-white text-[11px] py-2 overflow-hidden select-none"
        style={{
          background: 'linear-gradient(90deg, #100520, #230c42, #0d2318)',
          borderBottom: '1px solid rgba(192, 132, 252, 0.14)',
        }}
      >
        <div className="animate-marquee-ltr flex items-center space-x-12 whitespace-nowrap">
          <span className="flex items-center gap-2">
            <span className="text-amber-400">⚡</span>
            <span>SIGN UP AND GET 20% OFF YOUR FIRST ORDER • USE CODE: <strong className="underline tracking-wider text-[#F9A8D4]">SHOP10</strong></span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400">📦</span>
            <span>FREE DELIVERY ALL OVER INDIA ON ORDERS ABOVE ₹999</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#C084FC]">🔒</span>
            <span>100% SECURE CHECKOUT WITH RAZORPAY & INSTANT GMAIL VERIFICATION</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#F9A8D4]">✨</span>
            <span>NEW STREETWEAR & LUXURY DROP 2026 LIVE NOW</span>
          </span>

          {/* Duplicated for seamless infinite loop */}
          <span className="flex items-center gap-2">
            <span className="text-amber-400">⚡</span>
            <span>SIGN UP AND GET 20% OFF YOUR FIRST ORDER • USE CODE: <strong className="underline tracking-wider text-[#F9A8D4]">SHOP10</strong></span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-emerald-400">📦</span>
            <span>FREE DELIVERY ALL OVER INDIA ON ORDERS ABOVE ₹999</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#C084FC]">🔒</span>
            <span>100% SECURE CHECKOUT WITH RAZORPAY & INSTANT GMAIL VERIFICATION</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[#F9A8D4]">✨</span>
            <span>NEW STREETWEAR & LUXURY DROP 2026 LIVE NOW</span>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">

          {/* Mobile Menu Button & Brand */}
          <div className="flex min-w-0 items-center justify-start gap-2.5 sm:gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-sm hover:border-[#F9A8D4]/50 hover:bg-white/15 active:scale-95 transition"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
            <Link
              to="/"
              className="flex h-9 items-center text-xl sm:text-3xl font-black leading-none tracking-tighter text-white uppercase"
            >
              SHOP.<span style={{ color: '#F9A8D4' }}>CO</span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-semibold text-white/80">
            <Link to="/new-arrivals" className="hover:text-[#F9A8D4] transition">New Arrivals</Link>
            <Link to="/watches" className="hover:text-[#F9A8D4] transition">Videos</Link>
            <Link to="/sellers" className="hover:text-[#F9A8D4] transition">Sellers</Link>
            <Link to="/developer" className="hover:text-[#F9A8D4] transition">Developer</Link>
            {isAdmin && (
              <Link to="/admin" className="text-emerald-400 hover:text-emerald-300 transition font-bold">Admin</Link>
            )}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden sm:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search for products, brands, cargo..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full text-sm rounded-full py-2.5 pl-10 pr-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C084FC]"
              style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.14)' }}
            />
            <button type="submit" className="absolute left-3.5 top-3 text-white/50 hover:text-[#F9A8D4] transition">
              <SearchIcon className="w-4 h-4" />
            </button>
          </form>

          {/* Action Icons */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:text-[#F9A8D4] hover:bg-white/10 transition"
              title="Wishlist"
            >
              <HeartIcon className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-pink-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((open) => !open)}
              className="sm:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/85 hover:text-[#F9A8D4] hover:bg-white/10 transition"
              aria-label="Open search"
              aria-expanded={mobileSearchOpen}
            >
              <SearchIcon className="h-5 w-5" />
            </button>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-white/85 hover:text-[#FFC107] hover:bg-white/10 transition"
              title="Shopping Bag"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 text-black text-[10px] font-black rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
                >
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* User Profile / Login */}
            {isAuthenticated ? (
              <div className="relative">
                <Link
                  to={isAdmin ? '/admin/profile' : '/profile'}
                  className="md:hidden flex h-9 w-9 items-center justify-center rounded-full transition"
                  aria-label="Open profile"
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt={user.name || 'Profile'}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-[#C084FC]/50"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-black text-black"
                      style={{ background: 'linear-gradient(135deg,#F9A8D4,#C084FC)' }}
                    >
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}
                </Link>

                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="hidden items-center gap-2 rounded-full p-1 hover:bg-white/10 transition md:flex"
                  aria-label="Open account menu"
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt={user.name || 'Profile'}
                      className="h-8 w-8 rounded-full object-cover ring-2 ring-[#C084FC]/50"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-black text-black"
                      style={{ background: 'linear-gradient(135deg,#F9A8D4,#C084FC)' }}
                    >
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 rounded-2xl shadow-2xl py-2 z-50"
                    style={{
                      background: 'rgba(18, 7, 36, 0.98)',
                      border: '1px solid rgba(192, 132, 252, 0.25)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    <div className="px-4 py-2.5 border-b border-white/10">
                      <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                      <p className="text-xs text-white/50 truncate">{user?.email}</p>
                      <div className="mt-1.5">
                        {user?.isEmailVerified ? (
                          <span
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(16,185,129,0.16)', border: '1px solid rgba(52,211,153,0.28)' }}
                          >
                            <CheckIcon className="w-3 h-3" />
                            <span>Gmail Verified</span>
                          </span>
                        ) : (
                          <Link
                            to="/verify-email"
                            onClick={() => setUserDropdownOpen(false)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 px-2 py-0.5 rounded-full hover:underline"
                            style={{ background: 'rgba(245,158,11,0.16)', border: '1px solid rgba(251,191,36,0.28)' }}
                          >
                            <span>⚠️ Verify Gmail (Enter OTP)</span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <Link
                      to={isAdmin ? '/admin/profile' : '/profile'}
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/my-orders"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      Orders
                    </Link>

                    <Link
                      to="/wishlist"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      My Wishlist ({wishlistCount})
                    </Link>

                    {isAdmin && (
                      <>
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-emerald-400 font-medium hover:bg-white/10 hover:text-emerald-300"
                        >
                          ⚡ Admin Dashboard
                        </Link>
                        <Link
                          to="/admin/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                        >
                          Admin Profile
                        </Link>
                      </>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/15 hover:text-red-300"
                    >
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full p-0 text-black sm:w-auto sm:px-4 text-sm font-bold hover:brightness-110 transition"
                style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
              >
                <UserIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Log In</span>
              </Link>
            )}

          </div>
        </div>

        {mobileSearchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="sm:hidden absolute left-4 right-4 top-[64px] z-[55] rounded-2xl p-2 shadow-2xl"
            style={{
              background: 'rgba(18, 7, 36, 0.98)',
              border: '1px solid rgba(192, 132, 252, 0.25)',
            }}
          >
            <div className="relative">
              <input
                type="search"
                autoFocus
                placeholder="Search products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full rounded-xl py-3 pl-11 pr-4 text-white placeholder-white/40 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.14)' }}
              />
              <button type="submit" className="absolute left-4 top-3.5 text-white/50 hover:text-white" aria-label="Search">
                <SearchIcon className="h-5 w-5" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside
            className="fixed left-0 top-0 h-[100dvh] w-[82%] max-w-sm overscroll-contain overflow-y-auto shadow-2xl p-5 pb-[env(safe-area-inset-bottom)] flex flex-col touch-pan-y"
            style={{
              background: 'linear-gradient(to bottom, #1e0b38, #120924, #0d2318)',
              borderRight: '1px solid rgba(192, 132, 252, 0.2)',
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black tracking-tighter text-white">
                SHOP.<span style={{ color: '#F9A8D4' }}>CO</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="h-10 w-10 rounded-xl border border-white/15 flex items-center justify-center text-white hover:bg-white/10"
                aria-label="Close menu"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-5 flex flex-col gap-2">
              {[
                ['/new-arrivals', 'New Arrivals'],
                ['/watches', 'Videos'],
                ['/sellers', 'Sellers'],
                ['/developer', 'Developer'],
              ].map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl border border-white/10 px-4 py-3.5 text-sm font-bold text-white hover:border-[#F9A8D4]/40 hover:bg-white/10 transition"
                >
                  {label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 rounded-2xl px-4 py-3.5 text-sm font-bold text-emerald-400"
                  style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}
                >
                  Admin
                </Link>
              )}
            </nav>
            <div className="mt-auto border-t border-white/10 pt-4">
              <Link
                to={isAuthenticated ? (isAdmin ? '/admin/profile' : '/profile') : '/login'}
                onClick={() => setMobileMenuOpen(false)}
                className="mb-2 flex items-center justify-between rounded-xl px-3 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-white/10"
              >
                <span>Settings</span>
                <span aria-hidden="true">›</span>
              </Link>
              {isAuthenticated ? (
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-xl px-3 py-3 text-left text-sm font-bold text-red-400 hover:bg-red-500/15"
                  >
                    Logout
                  </button>
                  <Link
                    to={isAdmin ? '/admin/profile' : '/profile'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center rounded-xl px-3 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    Profile & Account
                  </Link>
                  <Link
                    to="/my-orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center rounded-xl px-3 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center rounded-xl px-3 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    Wishlist
                  </Link>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center rounded-xl px-4 py-3 text-sm font-black text-black"
                  style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
                >
                  Login
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};

export default Navbar;
