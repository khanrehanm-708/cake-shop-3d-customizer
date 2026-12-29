import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingBag, ArrowLeft, Plus, Minus, CheckCircle } from 'lucide-react';
import { fetchProducts, fetchVariants } from '../lib/data.js';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [variants, setVariants] = useState([]);
  const [selectedVariants, setSelectedVariants] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then((list) => {
        if (cancelled) return;
        setProduct(list.find((p) => String(p.id) === String(id)) || null);
      })
      .catch(() => {
        if (cancelled) return;
        setProduct(null);
      });
    fetchVariants(id)
      .then((list) => {
        if (cancelled) return;
        setVariants(list);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return <div className="pt-24 text-center"><div className="inline-block w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>;
  }
  if (!product) {
    return <div className="pt-24 text-center"><p className="text-slate-600">Product not found.</p><Link to="/menu" className="text-brand-600">Back to menu</Link></div>;
  }

  const weightVariants = variants.filter((v) => v.variant_type === 'weight' || v.variant_type === 'size');
  const flavourVariants = variants.filter((v) => v.variant_type === 'flavour');
  const addonVariants = variants.filter((v) => v.variant_type === 'addon');

  const basePrice = Number(product.price);
  const variantDelta = (selectedVariants.reduce((sum, v) => sum + Number(v.price_delta || 0), 0));
  const addonDelta = (selectedAddons.reduce((sum, a) => sum + Number(a.price_delta || 0), 0));
  const unitPrice = basePrice + variantDelta + addonDelta;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      variants: selectedVariants,
      addons: selectedAddons,
    };
    addToCart(item);
    // Brief confirmation
    const btn = document.querySelector('button.add-to-cart-btn');
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = '<CheckCircle className="w-4 h-4" /> Added';
      setTimeout(() => { btn.innerHTML = original; }, 1500);
    }
  };

  const isVariantSelected = (v) => selectedVariants.some((sv) => sv.id === v.id && sv.variant_type === v.variant_type);
  const isAddonSelected = (a) => selectedAddons.some((sa) => sa.id === a.id);

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={product.image} alt={product.name} className="w-full h-96 object-cover rounded-2xl shadow" />
        <div>
          <Link to="/menu" className="inline-flex items-center gap-1 text-sm text-slate-500 mb-4"><ArrowLeft className="w-4 h-4" />Back</Link>
          <h1 className="font-display text-4xl text-slate-900 mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 fill-brand-400 text-brand-400" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
          </div>
          <p className="text-slate-600 mb-6">{product.description}</p>

          {weightVariants.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-700 mb-3">Size / Weight</p>
              <div className="flex flex-wrap gap-2">
                {weightVariants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariants(selectedVariants.filter((sv) => !(sv.id === v.id && sv.variant_type === v.variant_type)).concat({ ...v, variant_type: v.variant_type }))}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${isVariantSelected(v) ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'}`}
                  >
                    {v.label} {v.price_delta > 0 ? `+₹${v.price_delta}` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {flavourVariants.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-700 mb-3">Flavour</p>
              <div className="flex flex-wrap gap-2">
                {flavourVariants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariants(selectedVariants.filter((sv) => !(sv.id === v.id && sv.variant_type === v.variant_type)).concat({ ...v, variant_type: v.variant_type }))}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${isVariantSelected(v) ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'}`}
                  >
                    {v.label} {v.price_delta > 0 ? `+₹${v.price_delta}` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {addonVariants.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-700 mb-3">Add-ons</p>
              <div className="flex flex-wrap gap-2">
                {addonVariants.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedAddons(isAddonSelected(a) ? selectedAddons.filter((sa) => sa.id !== a.id) : [...selectedAddons, a])}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${isAddonSelected(a) ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'}`}
                  >
                    {a.label} {a.price_delta > 0 ? `+₹${a.price_delta}` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Quantity</span>
              <div className="flex items-center gap-1">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"><Minus className="w-4 h-4" /></button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          <p className="text-xl font-bold text-brand-600 mb-6">₹{unitPrice.toLocaleString()} x {quantity} = ₹{totalPrice.toLocaleString()}</p>

          <button onClick={handleAddToCart} className="add-to-cart-btn flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition">
            <ShoppingBag className="w-5 h-5" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
