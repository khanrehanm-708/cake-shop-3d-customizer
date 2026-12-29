import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingBag, ArrowLeft } from 'lucide-react';
import { fetchProducts } from '../lib/data.js';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts()
      .then((list) => setProduct(list.find((p) => String(p.id) === String(id)) || null))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="pt-24 text-center"><div className="inline-block w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>;
  }
  if (!product) {
    return <div className="pt-24 text-center"><p className="text-slate-600">Product not found.</p><Link to="/menu" className="text-brand-600">Back to menu</Link></div>;
  }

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
          <p className="text-3xl font-bold text-brand-600 mb-6">₹{product.price.toLocaleString()}</p>
          <button onClick={() => addToCart(product)} className="flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition">
            <ShoppingBag className="w-5 h-5" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}