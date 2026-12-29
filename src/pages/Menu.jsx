import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingBag, Cake, Heart, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../lib/data.js';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  useEffect(() => {
    let alive = true;
    Promise.all([fetchProducts(), fetchCategories()])
      .then(([p, c]) => {
        if (!alive) return;
        setProducts(p);
        setCategories(c.map((x) => (typeof x === 'string' ? x : x.name)));
        setLoading(false);
      })
      .catch(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const filteredProducts = products.filter((p) => {
    if (filter === 'all') return true;
    return p.category.toLowerCase() === filter;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.id - b.id;
  });

  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">
            Our <span className="text-brand-600">Menu</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Discover our collection of handcrafted cakes and desserts
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2 rounded-full transition ${
              filter === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-white text-slate-600 hover:bg-brand-50'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat.toLowerCase())}
              className={`px-5 py-2 rounded-full transition ${
                filter === cat.toLowerCase()
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-slate-600 hover:bg-brand-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex justify-end mb-8">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white text-slate-600 border border-slate-200"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Sort: Price Low to High</option>
            <option value="price-desc">Sort: Price High to Low</option>
            <option value="rating">Sort: Rating</option>
          </select>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.filter((p) => p.available !== false).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow h-full flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button
                    className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:scale-110 transition"
                    aria-label="Add to favorites"
                  >
                    <Heart className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <Link to={`/product/${product.id}`} className="font-display text-xl text-slate-900 mb-2 hover:text-brand-600">{product.name}</Link>
                  <p className="text-sm text-slate-600 mb-3 flex-grow">{product.description}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 fill-brand-400 text-brand-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-brand-600">
                      ₹{product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
}