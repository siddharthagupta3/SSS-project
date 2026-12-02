import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  TrashIcon,
  PlusIcon,
  MinusIcon,
  ArrowRightIcon,
  ShoppingBagIcon,
} from '../components/common/Icons';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'SHOP10') {
      const discount = Math.round(cartSubtotal * 0.1);
      setPromoDiscount(discount);
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "SHOP10"');
      setPromoDiscount(0);
      setPromoApplied(false);
    }
  };

  const shippingFee = cartSubtotal > 999 || cartSubtotal === 0 ? 0 : 99;
  const tax = Math.round(cartSubtotal * 0.05);
  const total = Math.max(0, cartSubtotal - promoDiscount + shippingFee + tax);

  const handleCheckoutClick = () => {
    if (checkingOut) return;
    setCheckingOut(true);
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout', { state: { promoDiscount, promoCode: promoApplied ? 'SHOP10' : '' } });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-20">
        <div
          className="max-w-md w-full rounded-3xl p-10 text-center shadow-2xl"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(192,132,252,0.2)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-[#F9A8D4]"
            style={{ background: 'rgba(249,168,212,0.12)', border: '1px solid rgba(249,168,212,0.25)' }}
          >
            <ShoppingBagIcon className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight text-white">Your Cart is Empty</h2>
          <p className="text-sm text-white/60 mt-2 max-w-sm mx-auto">
            Looks like you haven't added anything to your cart yet. Explore our latest drops!
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-block text-black px-8 py-3.5 rounded-full text-sm font-black hover:brightness-110 transition active:scale-95 shadow-xl"
            style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
          >
            Explore Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[75vh]">
      <div className="flex items-baseline justify-between mb-8">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
          YOUR CART
        </h1>
        <span className="text-xs font-bold uppercase tracking-wider text-[#F9A8D4]">
          {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">

        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div
            className="rounded-3xl p-5 sm:p-6 space-y-6 shadow-xl"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(192,132,252,0.18)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {cartItems.map((item) => {
              const product = item.product || {};
              const title = product.title || item.title || 'Product';
              const image = product.images?.[0] || item.image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800';
              const price = item.price || product.discountPrice || product.price || 0;

              return (
                <div
                  key={item._id}
                  className="flex gap-4 sm:gap-6 pb-6 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  {/* Thumbnail */}
                  <div
                    className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden shrink-0"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                  </div>

                  {/* Info & Adjuster */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          to={`/product/${product._id || item.product}`}
                          className="font-bold text-sm sm:text-base text-white hover:text-[#F9A8D4] transition line-clamp-1"
                        >
                          {title}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-500/10 transition shrink-0"
                          title="Remove item"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-white/60">
                        {item.size && <span>Size: <strong className="text-[#C084FC]">{item.size}</strong></span>}
                        {item.color && <span>Color: <strong className="text-[#F9A8D4]">{item.color}</strong></span>}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-4 gap-3">
                      <span className="font-black text-base sm:text-lg text-white">
                        ₹{(price * item.quantity).toLocaleString('en-IN')}
                      </span>

                      {/* Quantity counter */}
                      <div
                        className="flex items-center gap-2 rounded-full px-2 py-1 text-xs text-white"
                        style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.14)' }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:text-[#F9A8D4] hover:bg-white/10 active:scale-90 disabled:opacity-35 transition"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-black min-w-[20px] text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:text-[#F9A8D4] hover:bg-white/10 active:scale-90 transition"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div
            className="rounded-3xl p-6 space-y-6 sticky top-24 shadow-xl"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(249,168,212,0.2)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <h2 className="text-xl font-black text-white">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-white/65">
                <span>Subtotal</span>
                <span className="font-bold text-white">₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>

              {promoApplied && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Promo Discount (10%)</span>
                  <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-white/65">
                <span>Delivery Fee</span>
                <span className="font-bold text-white">
                  {shippingFee === 0 ? <span className="text-emerald-400">FREE</span> : `₹${shippingFee}`}
                </span>
              </div>

              <div className="flex justify-between text-white/65">
                <span>GST (5%)</span>
                <span className="font-bold text-white">₹{tax.toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-white/15 pt-3 flex justify-between text-base font-black text-white">
                <span>Total</span>
                <span className="text-[#FFC107]">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="min-w-0 space-y-2">
              <div className="flex min-w-0 gap-2">
                <input
                  type="text"
                  placeholder="Promo code (SHOP10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="min-w-0 flex-1 basis-0 text-xs text-white placeholder-white/40 font-semibold px-3 sm:px-4 py-2.5 rounded-full outline-none uppercase focus:ring-2 focus:ring-[#C084FC]"
                  style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
                <button
                  type="submit"
                  className="shrink-0 text-black px-4 sm:px-5 py-2.5 rounded-full text-xs font-black hover:brightness-110 transition"
                  style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-xs text-red-400">{promoError}</p>}
              {promoApplied && <p className="text-xs text-emerald-400">Promo "SHOP10" applied successfully!</p>}
            </form>

            {/* Checkout Button */}
            <button
              onClick={handleCheckoutClick}
              disabled={checkingOut}
              className="w-full text-black py-4 rounded-full font-black text-sm flex items-center justify-center gap-2 hover:brightness-110 transition active:scale-95 shadow-xl disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
            >
              <span>{checkingOut ? 'Opening Checkout...' : 'Go to Checkout'}</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
