import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import api from '../api/client';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const cartItemsRef = useRef([]);
  cartItemsRef.current = cartItems;

  const qtyTimersRef = useRef({});
  const qtyControllersRef = useRef({});
  const qtySeqRef = useRef({});
  const qtyRollbackRef = useRef({});
  const removeLocksRef = useRef(new Set());
  const addLocksRef = useRef(new Set());
  const pendingAddPromisesRef = useRef(new Set());
  const pendingTempOpsRef = useRef({});

  const fetchBackendCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/cart');
      if (res.data.success && res.data.data?.items) {
        setCartItems(res.data.data.items);
      }
    } catch (err) {
      console.warn('Failed to fetch user cart:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchBackendCart();
  }, [fetchBackendCart]);

  useEffect(() => {
    const timers = qtyTimersRef.current;
    const controllers = qtyControllersRef.current;
    return () => {
      Object.values(timers).forEach((t) => clearTimeout(t));
      Object.values(controllers).forEach((c) => c?.abort());
    };
  }, []);

  const waitForCartSync = async () => {
    if (pendingAddPromisesRef.current.size === 0) return;
    await Promise.allSettled(Array.from(pendingAddPromisesRef.current));
  };

  // Optimistic instant add + single-flight background/awaitable sync
  const addToCart = (product, quantity = 1, size = 'M', color = 'Standard') => {
    if (!isAuthenticated) {
      return Promise.reject(new Error('LOGIN_REQUIRED'));
    }

    const lockKey = `${product._id}_${size}_${color}`;
    if (addLocksRef.current.has(lockKey)) {
      return Promise.resolve();
    }
    addLocksRef.current.add(lockKey);

    const prevSnapshot = cartItemsRef.current;
    const effectivePrice = product.discountPrice > 0 ? product.discountPrice : product.price;
    const existingItem = prevSnapshot.find(
      (item) =>
        (item.product?._id || item.product) === product._id &&
        item.size === size &&
        item.color === color
    );
    const tempId = existingItem
      ? existingItem._id
      : `temp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    // Immediate UI update (0ms)
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          (item.product?._id || item.product) === product._id &&
          item.size === size &&
          item.color === color
      );
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + Number(quantity) } : item
        );
      }
      return [
        ...prev,
        {
          _id: tempId,
          product,
          quantity: Number(quantity),
          size,
          color,
          price: effectivePrice,
        },
      ];
    });

    const syncPromise = (async () => {
      try {
        const res = await api.post('/cart', {
          productId: product._id,
          quantity,
          size,
          color,
        });
        if (res.data.success && res.data.data?.items) {
          const serverItems = res.data.data.items;
          const pendingOp = pendingTempOpsRef.current[tempId];
          delete pendingTempOpsRef.current[tempId];

          const matched = serverItems.find(
            (item) =>
              (item.product?._id || item.product) === product._id &&
              item.size === size &&
              item.color === color
          );

          if (pendingOp && matched) {
            if (pendingOp.deleted) {
              setCartItems(serverItems.filter((i) => i._id !== matched._id));
              await api.delete(`/cart/${matched._id}`);
              return;
            }
            if (pendingOp.quantity && pendingOp.quantity !== matched.quantity) {
              setCartItems(
                serverItems.map((i) =>
                  i._id === matched._id ? { ...i, quantity: pendingOp.quantity } : i
                )
              );
              const putRes = await api.put(`/cart/${matched._id}`, {
                quantity: pendingOp.quantity,
              });
              if (putRes.data.success && putRes.data.data?.items) {
                setCartItems(putRes.data.data.items);
              }
              return;
            }
          }

          setCartItems(serverItems);
        }
      } catch (err) {
        delete pendingTempOpsRef.current[tempId];
        setCartItems(prevSnapshot);
        throw new Error(err.response?.data?.message || 'Could not add product to cart');
      } finally {
        addLocksRef.current.delete(lockKey);
        pendingAddPromisesRef.current.delete(syncPromise);
      }
    })();

    pendingAddPromisesRef.current.add(syncPromise);
    return syncPromise;
  };

  // Instant optimistic quantity update + single-flight debounced sync (one response per burst)
  const updateQuantity = (itemId, quantity) => {
    const targetQty = Math.max(1, Number(quantity));
    if (quantity < 1) return;

    if (!qtyRollbackRef.current[itemId]) {
      qtyRollbackRef.current[itemId] = cartItemsRef.current;
    }

    // Immediate UI update (0ms)
    setCartItems((prev) =>
      prev.map((item) => (item._id === itemId ? { ...item, quantity: targetQty } : item))
    );

    if (!isAuthenticated) return;

    if (String(itemId).startsWith('temp_')) {
      pendingTempOpsRef.current[itemId] = {
        ...(pendingTempOpsRef.current[itemId] || {}),
        quantity: targetQty,
      };
      return;
    }

    if (qtyTimersRef.current[itemId]) {
      clearTimeout(qtyTimersRef.current[itemId]);
    }

    const seq = (qtySeqRef.current[itemId] || 0) + 1;
    qtySeqRef.current[itemId] = seq;

    qtyTimersRef.current[itemId] = setTimeout(async () => {
      if (qtyControllersRef.current[itemId]) {
        qtyControllersRef.current[itemId].abort();
      }
      const controller = new AbortController();
      qtyControllersRef.current[itemId] = controller;

      try {
        const res = await api.put(
          `/cart/${itemId}`,
          { quantity: targetQty },
          { signal: controller.signal }
        );
        if (qtySeqRef.current[itemId] === seq && res.data.success && res.data.data?.items) {
          setCartItems(res.data.data.items);
          delete qtyRollbackRef.current[itemId];
        }
      } catch (err) {
        if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
        console.error('Update quantity failed:', err.message);
        if (qtySeqRef.current[itemId] === seq && qtyRollbackRef.current[itemId]) {
          setCartItems(qtyRollbackRef.current[itemId]);
          delete qtyRollbackRef.current[itemId];
        }
      }
    }, 240);
  };

  const removeFromCart = async (itemId) => {
    if (removeLocksRef.current.has(itemId)) return;
    removeLocksRef.current.add(itemId);

    if (qtyTimersRef.current[itemId]) {
      clearTimeout(qtyTimersRef.current[itemId]);
      delete qtyTimersRef.current[itemId];
    }
    if (qtyControllersRef.current[itemId]) {
      qtyControllersRef.current[itemId].abort();
    }

    const prevSnapshot = cartItemsRef.current;
    setCartItems((prev) => prev.filter((item) => item._id !== itemId));

    if (!isAuthenticated) {
      removeLocksRef.current.delete(itemId);
      return;
    }

    if (String(itemId).startsWith('temp_')) {
      pendingTempOpsRef.current[itemId] = { deleted: true };
      removeLocksRef.current.delete(itemId);
      return;
    }

    try {
      const res = await api.delete(`/cart/${itemId}`);
      if (res.data.success && res.data.data?.items) {
        setCartItems(res.data.data.items);
      }
    } catch (err) {
      console.error('Remove item failed:', err.message);
      setCartItems(prevSnapshot);
    } finally {
      removeLocksRef.current.delete(itemId);
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await api.delete('/cart');
      } catch (err) {
        console.error('Clear cart failed:', err.message);
      }
    }
    setCartItems([]);
    localStorage.removeItem('sss_local_cart');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => {
    const p = item.product?.discountPrice > 0 ? item.product.discountPrice : item.product?.price || item.price;
    return acc + p * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchBackendCart,
        waitForCartSync,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
