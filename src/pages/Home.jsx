import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Heart, Star, Cake, Cake as CakeIcon } from 'lucide-react';
import { fetchProducts, fetchCategories, fetchTestimonials } from '../lib/data.js';
import { useCart } from '../context/CartContext';

// Floating decorative elements - inspired by reference design with strawberries, blackberries, flowers
const FloatingElements = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[
      { type: 'strawberry', top: '12%', left: '3%', size: 'text-5xl', delay: 0 },
      { type: 'strawberry', top: '75%', left: '2%', size: 'text-4xl', delay: 1 },
      { type: 'blueberry', top: '20%', right: '4%', size: 'text-3xl', delay: 0.5 },
      { type: 'blueberry', top: '65%', right: '8%', size: 'text-2xl', delay: 1.5 },
      { type: 'blueberry', top: '45%', right: '20%', size: 'text-xl', delay: 2 },
      { type: 'flower', top: '8%', right: '15%', size: 'text-4xl', delay: 0.8 },
      { type: 'flower', top: '70%', left: '18%', size: 'text-3xl', delay: 1.8 },
      { type: 'flower', top: '35%', left: '5%', size: 'text-2xl', delay: 2.5 },
      { type: 'leaf', top: '30%', left: '25%', size: 'text-3xl', delay: 0.3 },
      { type: 'leaf', top: '55%', right: '12%', size: 'text-xl', delay: 1.2 },
      { type: 'leaf', top: '85%', left: '30%', size: 'text-2xl', delay: 2.2 },
    ].map((el, i) => (
      <motion.div
        key={i}
        className={`absolute ${el.size}`}
        style={{ top: el.top, left: el.left, right: el.right }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 1, 0], y: [0, -20, -40, -60], rotate: [0, 15, -15, 10], scale: [0.5, 1, 1.2, 0.8] }}
        transition={{ duration: 8 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: el.delay }}
      >
        {el.type === 'strawberry' && '🍓'}
        {el.type === 'blueberry' && '🫐'}
        {el.type === 'flower' && '🌸'}
        {el.type === 'leaf' && '🌿'}
      </motion.div>
    ))}
  </div>
);

// Hero Section - Updated to match reference design aesthetic
function Hero() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Soft gradient background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-200/30 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-blush/50 blur-3xl animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-lavender/40 blur-3xl animate-pulse" style={{ animationDuration: '7s', animationDelay: '1s' }} />
      </div>

      <FloatingElements />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-sm mb-6 border border-brand-100"
            >
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span className="text-sm font-medium text-brand-700">Alisha Home Baker</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl text-slate-900 mb-6 leading-[1.1]"
            >
              Special cake
              <br />
              <span className="text-brand-600">every time</span>
              <br />
              <span className="text-slate-600">in our shop</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed"
            >
              Handcrafted with love using the finest ingredients. Every cake is
              made to order, perfect for your special moments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-600 text-white font-medium hover:bg-brand-700 transition shadow-lg hover:shadow-xl"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/custom-cake"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-brand-200 text-brand-700 font-medium hover:bg-brand-50 transition"
                >
                  <CakeIcon className="w-4 h-4" />
                  Build Your Cake
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats - more elegant */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex gap-10 mt-12 pt-8 border-t border-brand-100"
            >
              <div>
                <p className="text-3xl font-bold text-brand-600">10+</p>
                <p className="text-sm text-slate-500 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-brand-600">500+</p>
                <p className="text-sm text-slate-500 mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-brand-600">100%</p>
                <p className="text-sm text-slate-500 mt-1">Fresh Ingredients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Hero Image with floating elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main cake image with elegant frame */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"
                  alt="Premium Cake"
                  className="w-full h-auto object-cover"
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              {/* Floating ingredient badges - inspired by reference */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-1/4 glass-card rounded-2xl p-4 shadow-xl border border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center shadow-md">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-800">Fresh Daily</p>
                    <p className="text-xs text-slate-500">Baked at dawn</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -right-6 bottom-1/4 glass-card rounded-2xl p-4 shadow-xl border border-white/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-brand-400 text-brand-400" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-slate-800">4.9 / 5 Rating</p>
                <p className="text-xs text-slate-500">128+ reviews</p>
              </motion.div>

              {/* Small floating decorative elements around the image */}
              <motion.div
                animate={{ x: [0, 10, 0], y: [0, -5, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 text-4xl"
              >
                🍓
              </motion.div>
              <motion.div
                animate={{ x: [0, -10, 0], y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-8 -left-4 text-3xl"
              >
                🫐
              </motion.div>
              <motion.div
                animate={{ x: [0, 8, 0], y: [0, -8, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -left-6 text-3xl"
              >
                🌸
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// About Section - Elegant split-screen layout matching reference design
function About() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-100/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blush/50 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"
                alt="About our bakery"
                className="w-full h-full object-cover"
              />
              {/* Decorative corner elements */}
              <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-brand-300/50" />
              <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-brand-300/50" />
            </div>

            {/* Floating stats card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-8 left-8 glass-card rounded-2xl p-6 shadow-xl border border-white/30"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-brand-700">10+</p>
                  <p className="text-sm text-slate-600">Years of</p>
                  <p className="text-sm text-slate-600">Sweet Craftsmanship</p>
                </div>
              </div>
            </motion.div>

            {/* Small floating decorations around image */}
            <motion.div
              animate={{ x: [0, 15, 0], y: [0, -10, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 text-4xl"
            >
              🍓
            </motion.div>
            <motion.div
              animate={{ x: [0, -15, 0], y: [0, 15, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="absolute bottom-10 -left-4 text-3xl"
            >
              🌸
            </motion.div>
          </motion.div>

          {/* Right - Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-50 rounded-full mb-6 w-fit"
            >
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span className="text-sm font-medium text-brand-700">Our Story</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-4xl md:text-5xl text-slate-900 mb-6 leading-tight"
            >
              A Decade of
              <br />
              <span className="text-brand-600">Sweet Memories</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-y-5 text-slate-600 text-lg leading-relaxed"
            >
              <p>
                Alisha Home Baker was born from a simple passion: creating unforgettable
                desserts that bring joy to every celebration. What started as a small
                home baking business has grown into a beloved local favorite.
              </p>
              <p>
                We use only the freshest, finest ingredients - real butter, premium
                chocolate, fresh fruits - to create cakes that are as beautiful as
                they are delicious. Every cake tells a story, and we're honored to
                be part of yours.
              </p>
            </motion.div>

            {/* Features grid - more elegant */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-2 gap-4 mt-10"
            >
              {[
                { icon: Heart, title: 'Made with Love', desc: 'Every cake has a story' },
                { icon: Sparkles, title: 'Premium Quality', desc: 'Only the finest ingredients' },
                { icon: Cake, title: 'Custom Designs', desc: 'Personalized to your taste' },
                { icon: Star, title: 'Fresh Daily', desc: 'Baked fresh every morning' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-50"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Categories Section - Updated with softer, more elegant design
function Categories() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);
  if (categories.length === 0) return null;
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-brand-50/50 via-transparent to-blush/50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-50 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-700">Our Specialities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl text-slate-900 mb-4 leading-tight"
          >
            Explore Our
            <br />
            <span className="text-brand-600">Delicious Range</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            From classic favorites to custom creations, each crafted with care
            and the finest ingredients.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <Link
                to="/menu"
                className="block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-50"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 text-white font-display text-xl drop-shadow-lg">
                    {category.name}
                  </h3>
                  {/* Category icon overlay */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <CakeIcon className="w-6 h-6 text-brand-600" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{category.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-brand-600 text-sm font-medium group-hover:gap-3 transition-all">
                    View Collection
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Best Sellers Section - Updated with elegant design matching reference
function BestSellers() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetchProducts().then((p) => setProducts(p.slice(0, 4))).catch(() => {});
  }, []);

  if (products.length === 0) return null;
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-brand-100/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-blush/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-50 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-700">Customer Favorites</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl text-slate-900 mb-4 leading-tight"
          >
            Our Most Loved
            <br />
            <span className="text-brand-600">Creations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Handpicked by our customers, these signature cakes never disappoint.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-brand-50">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-medium text-brand-700 shadow-sm">
                    {product.tags?.[0] || product.category}
                  </span>
                  {/* Wishlist heart */}
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-50 hover:text-brand-600">
                    <Heart className="w-5 h-5 text-slate-400 hover:text-brand-500" />
                  </button>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">{product.name}</h3>
                  <p className="text-sm text-slate-500 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 fill-brand-400 text-brand-400" />
                    <span className="text-sm font-medium text-slate-700">{product.rating}</span>
                    <span className="text-sm text-slate-400">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-brand-50">
                    <span className="text-xl font-bold text-brand-600">₹{product.price.toLocaleString()}</span>
                    <button
                      onClick={() => addToCart({ ...product, price: product.price })}
                      className="px-4 py-2.5 rounded-full bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition shadow-sm hover:shadow-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section - Updated with elegant design
function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => {
    fetchTestimonials().then(setTestimonials).catch(() => {});
  }, []);
  if (testimonials.length === 0) return null;
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-100/30 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-blush/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-50 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-700">Testimonials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl text-slate-900 mb-4 leading-tight"
          >
            Sweet Words
            <br />
            <span className="text-brand-600">From Happy Hearts</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Don't just take our word for it - hear from our delighted customers.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-brand-50 relative"
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-6 text-brand-100 text-8xl font-serif leading-none">
                &ldquo;
              </div>
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-brand-400 text-brand-400" />
                ))}
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed relative z-10">"{t.text}"</p>
              <div className="flex items-center gap-4 relative z-10 pt-4 border-t border-brand-50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center shadow-md">
                  <span className="font-semibold text-white text-lg">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.product}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section - Updated with elegant design
function CTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-berry p-12 md:p-16 text-center text-white"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
            <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2" />
          </div>

          {/* Floating decorative elements in CTA */}
          <motion.div
            animate={{ y: [0, -15, 0], x: [0, 10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 left-6 text-5xl"
          >
            🍓
          </motion.div>
          <motion.div
            animate={{ y: [0, 15, 0], x: [0, -10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-6 right-6 text-4xl"
          >
            🫐
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], x: [0, -8, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-1/2 left-4 text-4xl"
          >
            🌸
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative text-7xl mb-4"
          >
            🎂
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight relative z-10"
          >
            Ready to Create
            <br />
            <span className="text-brand-100">Something Magical?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white/90 text-lg mb-10 max-w-2xl mx-auto leading-relaxed relative z-10"
          >
            Let us help you build the perfect cake for your celebration.
            Every detail, your way.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="relative z-10"
          >
            <Link
              to="/custom-cake"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-white text-brand-700 font-medium hover:bg-brand-50 transition shadow-xl hover:shadow-2xl whileHover:scale-[1.02] whileTap:scale-[0.98]"
            >
              Start Building Your Cake
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Categories />
      <BestSellers />
      <Testimonials />
      <CTA />
    </div>
  );
}