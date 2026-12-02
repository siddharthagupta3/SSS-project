import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['T-Shirts', 'Shirts', 'Jeans', 'Pants', 'Cargo Pants', 'Jackets', 'Hoodies', 'Shoes', 'Watches', 'Accessories', 'Groceries'];

const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

const SellerPage = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    title: '', description: '', category: 'T-Shirts', price: '', stock: 20,
  });
  const [generatingDescription, setGeneratingDescription] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Single-flight locks + loading states so rapid double/triple clicks NEVER duplicate uploads
  const [submittingProduct, setSubmittingProduct] = useState(false);
  const [submittingVideo, setSubmittingVideo] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingId, setDeletingId] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState('');

  const productLockRef = useRef(false);
  const videoLockRef = useRef(false);
  const editLockRef = useRef(false);
  const deleteLockRef = useRef(new Set());
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const loadProducts = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.get('/products?limit=100');
      setProducts((res.data.data?.products || []).filter((product) =>
        product.createdBy?.toString() === user?._id?.toString()
      ));
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load products');
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    loadProducts();
    api.get('/orders/seller/orders')
      .then((res) => setOrders(res.data.data || []))
      .catch(() => setOrders([]));
  }, [isAuthenticated, user?._id]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center min-h-[70vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-black text-white">Seller Dashboard</h1>
        <p className="mt-4 text-white/60">Upload products and videos after signing in.</p>
        <button
          onClick={() => navigate('/login', { state: { from: { pathname: '/sellers' } } })}
          className="mt-6 rounded-full px-6 py-3 text-sm font-black text-black hover:brightness-110 transition"
          style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
        >
          Sign In to Upload
        </button>
      </div>
    );
  }

  const updateField = (event) => setForm((current) => ({
    ...current,
    [event.target.name]: event.target.value,
  }));

  const submitProduct = async (event) => {
    event.preventDefault();
    if (productLockRef.current) return;
    productLockRef.current = true;
    setSubmittingProduct(true);
    setError('');
    setMessage('');
    try {
      if (!imageFiles.length) throw new Error('Select at least one product image');
      const uploadData = new FormData();
      imageFiles.forEach((file) => uploadData.append('images', file));
      const upload = await api.post('/products/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await api.post('/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        images: upload.data.data,
      });
      sessionStorage.removeItem('new_arrivals_cache');
      setMessage('Product uploaded and published publicly!');
      setForm({ title: '', description: '', category: 'T-Shirts', price: '', stock: 20 });
      setImageFiles([]);
      if (imageInputRef.current) imageInputRef.current.value = '';
      loadProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to upload product');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      productLockRef.current = false;
      setSubmittingProduct(false);
    }
  };

  const submitVideo = async (event) => {
    event.preventDefault();
    if (videoLockRef.current) return;
    videoLockRef.current = true;
    setSubmittingVideo(true);
    setError('');
    setMessage('');
    try {
      if (!videoFile) throw new Error('Select a product video');
      const data = new FormData();
      data.append('title', form.title);
      data.append('description', form.description);
      data.append('tags', form.category);
      data.append('video', videoFile);
      await api.post('/videos/seller/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Video uploaded and published publicly!');
      setVideoFile(null);
      if (videoInputRef.current) videoInputRef.current.value = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to upload video');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      videoLockRef.current = false;
      setSubmittingVideo(false);
    }
  };

  const deleteProduct = async (productId) => {
    if (deleteLockRef.current.has(productId)) return;
    if (!window.confirm('Delete this product publicly?')) return;
    deleteLockRef.current.add(productId);
    setDeletingId(productId);
    try {
      await api.delete(`/products/${productId}`);
      sessionStorage.removeItem('new_arrivals_cache');
      setProducts((current) => current.filter((item) => item._id !== productId));
      setMessage('Product deleted');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete product');
    } finally {
      deleteLockRef.current.delete(productId);
      setDeletingId('');
    }
  };

  const generateDescription = async () => {
    if (generatingDescription) return;
    if (!form.title.trim()) {
      setError('Enter a product title before generating a description');
      return;
    }
    setGeneratingDescription(true);
    setError('');
    try {
      const res = await api.post('/ai/generate-description', {
        title: form.title,
        category: form.category,
      });
      const { description, bullets, seoKeywords } = res.data.data;
      const seoLine = seoKeywords?.length ? `\n\nSEO keywords: ${seoKeywords.join(', ')}` : '';
      const bulletLine = bullets?.length ? `\n\n${bullets.map((bullet) => `• ${bullet}`).join('\n')}` : '';
      setForm((current) => ({
        ...current,
        description: `${description}${bulletLine}${seoLine}`.trim(),
      }));
      setMessage('AI description generated');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to generate description');
    } finally {
      setGeneratingDescription(false);
    }
  };

  const saveProductEdit = async (event) => {
    event.preventDefault();
    if (editLockRef.current) return;
    editLockRef.current = true;
    setSavingEdit(true);
    try {
      await api.put(`/products/${editingProduct._id}`, {
        title: editingProduct.title,
        description: editingProduct.description,
        category: editingProduct.category,
        price: Number(editingProduct.price),
        stock: Math.max(0, Number(editingProduct.stock)),
      });
      setProducts((current) => current.map((item) =>
        item._id === editingProduct._id ? { ...item, ...editingProduct } : item
      ));
      setEditingProduct(null);
      setMessage('Product updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update product');
    } finally {
      editLockRef.current = false;
      setSavingEdit(false);
    }
  };

  const updateOrderStatus = async (orderId, orderStatus) => {
    if (updatingOrderId === orderId) return;
    setUpdatingOrderId(orderId);
    setOrders((current) => current.map((order) =>
      order._id === orderId ? { ...order, orderStatus } : order
    ));
    try {
      await api.put(`/orders/seller/${orderId}/status`, { orderStatus });
      setMessage(`Order marked ${orderStatus}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update order');
    } finally {
      setUpdatingOrderId('');
    }
  };

  const printShippingLabel = (order) => {
    const address = order.shippingAddress || {};
    const printWindow = window.open('', '_blank', 'width=700,height=700');
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>Shipping Label</title><style>body{font-family:Arial;padding:32px}.label{border:2px solid #111;padding:24px;max-width:520px}.meta{border-bottom:1px solid #ccc;padding-bottom:12px;margin-bottom:16px}</style></head>
      <body><div class="label"><div class="meta"><strong>SHOP.CO</strong><br/>Order #${order._id?.slice(-8).toUpperCase()}</div>
      <strong>${address.fullName || ''}</strong><br/>${address.street || ''}<br/>${address.city || ''}, ${address.state || ''} ${address.postalCode || ''}<br/>${address.country || 'India'}<br/>Phone: ${address.phone || ''}</div></body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const updateStock = async (productId, stock) => {
    const nextStock = Math.max(0, Number(stock));
    setProducts((current) => current.map((item) =>
      item._id === productId ? { ...item, stock: nextStock } : item
    ));
    try {
      await api.put(`/products/${productId}`, { stock: nextStock });
      setMessage('Stock updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update stock');
    }
  };

  const totalSales = products.reduce((sum, product) => sum + Number(product.soldCount || 0), 0);
  const totalRevenue = products.reduce((sum, product) =>
    sum + (Number(product.soldCount || 0) * Number(product.discountPrice || product.price || 0)), 0
  );
  const pendingOrders = orders.filter((order) =>
    ['Pending', 'Processing', 'Packed'].includes(order.orderStatus)
  ).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-white">
      <h1 className="text-3xl font-black text-white">Seller Dashboard</h1>
      {error && <div className="mt-4 rounded-xl border border-red-500/40 p-3 text-sm text-red-300" style={{ background: 'rgba(239,68,68,0.12)' }}>{error}</div>}
      {message && <div className="mt-4 rounded-xl border border-emerald-500/35 p-3 text-sm text-emerald-300" style={{ background: 'rgba(16,185,129,0.14)' }}>{message}</div>}

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#C084FC]/30 p-5 text-white" style={{ background: 'rgba(192,132,252,0.12)' }}><p className="text-xs uppercase tracking-widest text-[#C084FC]">Total Sales</p><p className="mt-2 text-3xl font-black">{totalSales}</p></div>
        <div className="rounded-2xl border border-white/15 p-5" style={{ background: 'rgba(255,255,255,0.05)' }}><p className="text-xs uppercase tracking-widest text-white/50">Total Revenue</p><p className="mt-2 text-3xl font-black text-[#FFC107]">₹{totalRevenue.toLocaleString('en-IN')}</p></div>
        <div className="rounded-2xl border border-white/15 p-5" style={{ background: 'rgba(255,255,255,0.05)' }}><p className="text-xs uppercase tracking-widest text-white/50">Pending Orders</p><p className="mt-2 text-3xl font-black text-[#F9A8D4]">{pendingOrders}</p></div>
      </div>

      <form onSubmit={submitProduct} className="mt-6 grid gap-4 rounded-3xl border border-white/15 p-5 md:grid-cols-2" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <h2 className="text-xl font-black text-white md:col-span-2">Upload Product</h2>
        <input name="title" value={form.title} onChange={updateField} required placeholder="Product title" className="rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]" />
        <select name="category" value={form.category} onChange={updateField} className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]">
          {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
        </select>
        <input name="price" value={form.price} onChange={updateField} required type="number" min="0" placeholder="Price (INR)" className="rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]" />
        <input name="stock" value={form.stock} onChange={updateField} required type="number" min="0" placeholder="Stock quantity" className="rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]" />
        <div className="md:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-black text-white/80">Description</span>
            <button
              type="button"
              onClick={generateDescription}
              disabled={generatingDescription}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C084FC]/40 px-4 py-2 text-xs font-black text-[#C084FC] hover:bg-purple-500/20 disabled:opacity-60 transition"
              style={{ background: 'rgba(192,132,252,0.12)' }}
            >
              {generatingDescription && <Spinner />}
              <span>{generatingDescription ? 'Generating...' : 'Auto-Generate Description'}</span>
            </button>
          </div>
          <textarea name="description" value={form.description} onChange={updateField} required placeholder="Full product description" className="min-h-28 w-full rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]" />
        </div>
        <label className="text-xs font-black text-white/80 md:col-span-2">
          Product images
          <input ref={imageInputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple required onChange={(event) => setImageFiles([...event.target.files])} className="mt-2" />
        </label>
        <button
          type="submit"
          disabled={submittingProduct}
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-black text-black md:col-span-2 hover:brightness-110 transition disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
        >
          {submittingProduct && <Spinner />}
          <span>{submittingProduct ? 'Uploading Images & Publishing...' : 'Publish Product Publicly'}</span>
        </button>
      </form>

      <form onSubmit={submitVideo} className="mt-6 grid gap-4 rounded-3xl border border-white/15 p-5 md:grid-cols-2" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <h2 className="text-xl font-black text-white md:col-span-2">Upload Product Video</h2>
        <input name="title" value={form.title} onChange={updateField} required placeholder="Video title" className="rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]" />
        <select name="category" value={form.category} onChange={updateField} className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#C084FC]">
          {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
        </select>
        <textarea name="description" value={form.description} onChange={updateField} required placeholder="Video description" className="min-h-28 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/40 px-4 py-3 text-sm md:col-span-2 outline-none focus:ring-2 focus:ring-[#C084FC]" />
        <label className="text-xs font-black text-white/80 md:col-span-2">
          Product video
          <input ref={videoInputRef} type="file" accept="video/mp4,video/webm" required onChange={(event) => setVideoFile(event.target.files?.[0] || null)} className="mt-2" />
        </label>
        <button
          type="submit"
          disabled={submittingVideo}
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-black text-black md:col-span-2 hover:brightness-110 transition disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
        >
          {submittingVideo && <Spinner />}
          <span>{submittingVideo ? 'Uploading Video...' : 'Publish Video Publicly'}</span>
        </button>
      </form>

      <div className="mt-8">
        <h2 className="text-xl font-black text-white">My Products</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {products.map((product) => (
            <div key={product._id} className="overflow-hidden rounded-2xl border border-white/15" style={{ background: 'rgba(255,255,255,0.05)' }}>
              {product.images?.[0] && <img src={product.images[0]} alt={product.title} className="h-44 w-full object-cover" />}
              <div className="p-4">
                <p className="font-bold text-white">{product.title}</p>
                <p className="mt-1 text-sm text-[#FFC107] font-bold">₹{product.price}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-white/8 p-2"><span className="block text-white/40">Sold</span><strong>{product.soldCount || 0}</strong></div>
                  <div className="rounded-xl bg-white/8 p-2"><span className="block text-white/40">Views</span><strong>{product.views || 0}</strong></div>
                </div>
                <div className="mt-2">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ${Number(product.stock) > 0 ? 'text-emerald-300 bg-emerald-500/15' : 'text-red-300 bg-red-500/15'}`}>
                    {Number(product.stock) > 0 ? `In Stock · ${product.stock}` : 'Out of Stock'}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <label className="flex-1 text-xs font-bold text-white/60">
                    Stock
                    <input type="number" min="0" defaultValue={product.stock} onBlur={(event) => updateStock(product._id, event.target.value)} className="mt-1 w-full rounded-xl bg-white/8 border border-white/15 text-white px-3 py-2 text-sm" />
                  </label>
                  <button type="button" onClick={() => setEditingProduct({ ...product })} className="mt-5 rounded-xl bg-white/10 px-3 py-2 text-xs font-black text-white hover:bg-white/20">Edit</button>
                  <button
                    type="button"
                    disabled={deletingId === product._id}
                    onClick={() => deleteProduct(product._id)}
                    className="mt-5 rounded-xl bg-red-500/15 px-3 py-2 text-xs font-black text-red-400 hover:bg-red-500/25 disabled:opacity-50"
                  >
                    {deletingId === product._id ? '...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-black text-white">Orders for My Products</h2>
        {orders.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-white/20 p-6 text-sm text-white/50">No orders yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.map((order) => (
              <div key={order._id} className="rounded-2xl border border-white/15 p-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong className="text-white">#{order._id.slice(-8).toUpperCase()}</strong>
                  <select
                    value={order.orderStatus}
                    disabled={updatingOrderId === order._id}
                    onChange={(event) => updateOrderStatus(order._id, event.target.value)}
                    className="rounded-xl bg-white/10 border border-white/15 text-white px-3 py-2 text-xs font-bold disabled:opacity-60"
                  >
                    {['Pending', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>
                {order.orderItems.map((item) => <p key={item._id} className="mt-2 text-xs text-white/75">{item.title} × {item.quantity}</p>)}
                <button
                  type="button"
                  onClick={() => printShippingLabel(order)}
                  className="mt-3 rounded-xl border border-white/20 px-3 py-2 text-xs font-black text-white hover:bg-white/10 transition"
                >
                  Generate Shipping Label
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {editingProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form onSubmit={saveProductEdit} className="w-full max-w-lg rounded-3xl border border-white/15 p-6 shadow-2xl text-white" style={{ background: 'rgba(18,7,36,0.98)' }}>
            <h3 className="text-xl font-black">Edit Product</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <input value={editingProduct.title} onChange={(event) => setEditingProduct((current) => ({ ...current, title: event.target.value }))} required placeholder="Title" className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm sm:col-span-2" />
              <select value={editingProduct.category} onChange={(event) => setEditingProduct((current) => ({ ...current, category: event.target.value }))} className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm">
                {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
              <input type="number" min="0" value={editingProduct.price} onChange={(event) => setEditingProduct((current) => ({ ...current, price: event.target.value }))} required placeholder="Price" className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm" />
              <input type="number" min="0" value={editingProduct.stock} onChange={(event) => setEditingProduct((current) => ({ ...current, stock: event.target.value }))} required placeholder="Stock" className="rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm sm:col-span-2" />
              <textarea value={editingProduct.description} onChange={(event) => setEditingProduct((current) => ({ ...current, description: event.target.value }))} required className="min-h-32 rounded-xl bg-white/8 border border-white/15 text-white px-4 py-3 text-sm sm:col-span-2" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setEditingProduct(null)} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10">Cancel</button>
              <button
                type="submit"
                disabled={savingEdit}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-black text-black disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#F5B041,#FFC107)' }}
              >
                {savingEdit && <Spinner />}
                <span>{savingEdit ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SellerPage;
