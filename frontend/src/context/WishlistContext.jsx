import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import api from '../api/client';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const inFlightRef = useRef(new Set());

  useEffect(() => {
    const fetchWishlist = async () => {
      if (isAuthenticated) {
        try {
          setLoading(true);
          const res = await api.get('/auth/wishlist');
          if (res.data.success) {
            setWishlist(res.data.data || []);
          }
        } catch (err) {
          console.warn('Could not load user wishlist:', err.message);
        } finally {
          setLoading(false);
        }
      } else {
        setWishlist([]);
      }
    };

    fetchWishlist();
  }, [isAuthenticated]);

  const toggleWishlist = async (product) => {
    if (!isAuthenticated) {
      throw new Error('LOGIN_REQUIRED');
    }

    const productId = product._id || product;
    if (inFlightRef.current.has(productId)) return;
    inFlightRef.current.add(productId);

    const isPresent = wishlist.some((item) => (item._id || item) === productId);

    // Optimistic instant heart toggle
    setWishlist((prev) =>
      isPresent
        ? prev.filter((item) => (item._id || item) !== productId)
        : [...prev, product]
    );

    try {
      const res = await api.post(`/auth/wishlist/${productId}`);
      if (res.data.success) {
        return res.data.isWishlisted;
      }
    } catch (err) {
      console.error('Toggle wishlist failed:', err.message);
      // Rollback on failure
      setWishlist((prev) =>
        isPresent
          ? [...prev, product]
          : prev.filter((item) => (item._id || item) !== productId)
      );
    } finally {
      inFlightRef.current.delete(productId);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => (item._id || item) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        loading,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
