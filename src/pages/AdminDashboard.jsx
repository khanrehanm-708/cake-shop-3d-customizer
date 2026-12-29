import React, { useState, useEffect, useMemo } from 'react';
import { supabase, hasSupabase } from '../lib/supabase.js';
import { fetchProducts, fetchCategories, fetchTestimonials, fetchOrders, updateOrderDetails, saveProductsToDb, deleteProductFromDb, saveImagesToDb, deleteImagesFromDb, uploadImage, deleteImage, listImages, fetchBanners, saveBannersToDb, deleteBannerFromDb, fetchHomeContent, saveHomeContentToDb, saveSiteSettingsToDb } from '../lib/data.js';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Image,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  Trash2,
  Edit,
  Eye,
  Lock,
  Unlock,
  Save,
  ArrowLeft,
  Home,
  Layers,
  Palette,
  Sparkles,
  Package,
  MessageSquare,
  BarChart2,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Bell,
  Calendar,
  DollarSign,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Heart,
  Tag,
  Zap,
  Shield,
  Key,
  Mail,
  Phone,
  MapPin,
  Globe,
  Moon,
  Sun,
  Camera,
  Music,
  Gift,
  Flower2,
  Cookie,
  Coffee,
  Utensils,
  Cake,
  Crown,
  Award,
  Medal,
  Trophy,
  Gem,
  Diamond,
  Sparkle,
  AlertTriangle,
} from 'lucide-react';

// Admin auth is handled by Supabase Auth (email+password). See supabase/schema.sql admin_users table for role gating.

const STORAGE_KEYS = {
  AUTH: 'alisha_admin_auth',
  PRODUCTS: 'alisha_products',
  CATEGORIES: 'alisha_categories',
  TESTIMONIALS: 'alisha_testimonials',
  HOME_CONTENT: 'alisha_home_content',
  CAKE_OPTIONS: 'alisha_cake_options',
  ORDERS: 'alisha_orders',
  BANNERS: 'alisha_banners',
  SETTINGS: 'alisha_settings',
};

const defaultHomeContent = {
  hero: {
    title: "Handcrafted with Love",
    subtitle: "Every cake tells a story. Let us bake yours.",
    ctaText: "Explore Our Cakes",
    ctaLink: "/menu",
    backgroundImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80",
  },
  about: {
    title: "Our Story",
    description: "Founded in 2019, Alisha Home Baker started as a passion project in a small kitchen. Today, we're a beloved local bakery known for our artisanal approach, premium ingredients, and cakes that bring joy to every celebration.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    stats: [
      { label: "Years of Excellence", value: "5+" },
      { label: "Happy Customers", value: "2000+" },
      { label: "Custom Cakes Delivered", value: "5000+" },
      { label: "Flavor Combinations", value: "100+" },
    ],
  },
  features: [
    { icon: "Heart", title: "Made with Love", description: "Every cake is handcrafted with passion and attention to detail" },
    { icon: "Sparkles", title: "Premium Ingredients", description: "Only the finest, freshest ingredients make it into our kitchen" },
    { icon: "Truck", title: "Free Delivery", description: "Complimentary delivery on orders over ₹2000 within city limits" },
    { icon: "Crown", title: "Custom Designs", description: "Your imagination is our only limitation - we bring dreams to life" },
  ],
  cta: {
    title: "Ready for Something Sweet?",
    subtitle: "Let's create something amazing together for your next celebration",
    primaryText: "Start Custom Order",
    primaryLink: "/custom-cake",
    secondaryText: "View Menu",
    secondaryLink: "/menu",
  },
};

const defaultBanners = [
  { id: 1, title: "Wedding Season Special", subtitle: "Book your dream wedding cake now", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80", link: "/custom-cake", active: true, position: "hero" },
  { id: 2, title: "Birthday Bonanza", subtitle: "20% off on all birthday cakes this month", image: "https://images.unsplash.com/photo-1617829204465-4549a7ff9088?w=1600&q=80", link: "/menu?category=birthday", active: true, position: "banner" },
];

const defaultOrders = [
  { id: "ORD-001", customer: "Priya Sharma", email: "priya@email.com", phone: "+91 98765 43210", items: [{ name: "Custom Round Cake (Medium)", qty: 1, price: 2200 }], total: 2200, status: "delivered", date: "2024-12-15", address: "123 MG Road, Bangalore" },
  { id: "ORD-002", customer: "Rahul Mehta", email: "rahul@email.com", phone: "+91 98765 43211", items: [{ name: "Chocolate Fudge Cake", qty: 2, price: 1500 }], total: 3000, status: "processing", date: "2024-12-18", address: "456 Brigade Road, Bangalore" },
  { id: "ORD-003", customer: "Anjali Singh", email: "anjali@email.com", phone: "+91 98765 43212", items: [{ name: "Red Velvet Cake", qty: 1, price: 1400 }, { name: "Strawberry Cupcake", qty: 6, price: 150 }], total: 2300, status: "pending", date: "2024-12-20", address: "789 Koramangala, Bangalore" },
];

function getFromStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event('storage'));
}

function IconComponent({ name, className = "w-5 h-5" }) {
  const icons = {
    LayoutDashboard, Image, ShoppingBag, Users, Settings, LogOut, Menu, X, Plus, Trash2, Edit, Eye,
    Lock, Unlock, Save, ArrowLeft, Home, Layers, Palette, Sparkles, Package, MessageSquare,
    BarChart2, ChevronDown, ChevronUp, Search, Filter, Download, Upload, RefreshCw, Bell,
    Calendar, DollarSign, Truck, CheckCircle, XCircle, Clock, Star, Heart, Tag, Zap, Shield,
    Key, Mail, Phone, MapPin, Globe, Moon, Sun, Camera, Music, Gift, Flower2, Cookie, Coffee,
    Utensils, Cake, Crown, Award, Medal, Trophy, Gem, Diamond, Sparkle,
  };
  const Icon = icons[name] || LayoutDashboard;
  return <Icon className={className} />;
}

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (hasSupabase) {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        onLogin();
      } else {
        // dev fallback only
        if (email === 'admin@alishahomebaker.com' && password === 'alisha2024') {
          localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ token: 'dev-admin', email }));
          onLogin();
        } else {
          setError('Invalid credentials');
        }
      }
    } catch (err) {
      setError(err?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-pink-50 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 border border-brand-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
            <Cake className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-2">Sign in to manage your bakery</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              {error}
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none transition"
              placeholder="admin@alishahomebaker.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none transition pr-12"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <IconComponent name={showPassword ? 'Eye' : 'Eye'} className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
          >
            <Lock className="w-5 h-5" />
            Sign In
          </button>
        </form>

        <div className="mt-6 p-4 rounded-xl bg-slate-50 text-sm text-slate-500 text-center">
          <p className="font-medium text-slate-700 mb-1">Demo Credentials</p>
          <p>Email: admin@alishahomebaker.com</p>
          <p>Password: alisha2024</p>
        </div>
      </div>
    </motion.div>
  );
}

function Sidebar({ activeTab, onTabChange, onLogout }) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'products', label: 'Products', icon: 'Package' },
    { id: 'categories', label: 'Categories', icon: 'Tag' },
    { id: 'custom-cake', label: 'Custom Cake', icon: 'Cake' },
    { id: 'home', label: 'Homepage', icon: 'Home' },
    { id: 'banners', label: 'Banners', icon: 'Image' },
    { id: 'testimonials', label: 'Testimonials', icon: 'MessageSquare' },
    { id: 'orders', label: 'Orders', icon: 'ShoppingBag' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-brand-100 flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-brand-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-pink-500 flex items-center justify-center">
            <Cake className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-display text-xl text-slate-900">Alisha Home Baker</h2>
            <p className="text-xs text-slate-500">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                  activeTab === tab.id
                    ? 'bg-brand-50 text-brand-700 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <IconComponent name={tab.icon} className={activeTab === tab.id ? 'text-brand-600' : 'text-slate-400'} />
                <span className="font-medium">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-brand-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-red-600 transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

function Header({ activeTab, onMenuClick }) {
  const tabTitles = {
    overview: 'Dashboard Overview',
    products: 'Product Management',
    categories: 'Category Management',
    'custom-cake': 'Custom Cake Options',
    home: 'Homepage Content',
    banners: 'Banner Management',
    testimonials: 'Testimonials',
    orders: 'Order Management',
    settings: 'Settings',
  };

  return (
    <header className="bg-white border-b border-brand-100 sticky top-0 z-30">
      <div className="flex items-center justify-between h-16 px-6 lg:pl-72">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="font-display text-xl text-slate-900">{tabTitles[activeTab] || 'Dashboard'}</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-700 text-sm font-medium">
            <Shield className="w-4 h-4" />
            Admin
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
            A
          </div>
        </div>
      </div>
    </header>
  );
}

function StatCard({ title, value, change, icon, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="font-display text-3xl font-bold text-slate-900 mt-1">{value}</p>
          {change && (
            <p className="text-sm text-green-600 font-medium mt-2 flex items-center gap-1">
              <ChevronUp className="w-4 h-4" />
              {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <IconComponent name={icon} className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

function DataTable({ columns, data, onEdit, onDelete, onView, emptyMessage = "No data available", keyField = 'id' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 text-sm font-semibold text-slate-600 uppercase tracking-wider">
                {col.label}
              </th>
            ))}
            <th className="text-right px-4 py-3 text-sm font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-slate-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row[keyField]} className="hover:bg-slate-50 transition">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-sm text-slate-700">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {onView && (
                      <button
                        onClick={() => onView(row)}
                        className="p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        className="p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className={`bg-white rounded-3xl shadow-2xl w-full ${sizes[size]} max-h-[90vh] overflow-y-auto border border-brand-100`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-brand-100 sticky top-0 bg-white z-10 rounded-t-3xl">
              <h2 className="font-display text-xl text-slate-900">{title}</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FormField({ label, type = 'text', value, onChange, placeholder, required, error, children, className = '' }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700">{label} {required && <span className="text-red-500">*</span>}</label>
      {children || (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full px-4 py-3 rounded-xl border-2 transition ${error ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-brand-500'} outline-none ${className}`}
        />
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function OverviewTab({ products, categories, testimonials, orders, cakeOptions, homeContent, banners }) {
  const stats = useMemo(() => ({
    totalProducts: products.length,
    totalCategories: categories.length,
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, o) => sum + (o.total || 0), 0),
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    deliveredOrders: orders.filter(o => o.status === 'delivered').length,
  }), [products, categories, orders]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Products" value={stats.totalProducts} change="+2 this month" icon="Package" color="bg-brand-500" />
        <StatCard title="Total Orders" value={stats.totalOrders} change="+5 this week" icon="ShoppingBag" color="bg-pink-500" />
        <StatCard title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} change="+12% this month" icon="DollarSign" color="bg-emerald-500" />
        <StatCard title="Pending Orders" value={stats.pendingOrders} icon="Clock" color="bg-amber-500" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
          <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-brand-600" />
            Recent Orders
          </h3>
          <DataTable
            columns={[
              { key: 'id', label: 'Order ID' },
              { key: 'customer', label: 'Customer' },
              { key: 'total', label: 'Total', render: (v) => `₹${v.toLocaleString()}` },
              { key: 'status', label: 'Status', render: (v) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  v === 'delivered' ? 'bg-green-100 text-green-700' :
                  v === 'processing' ? 'bg-blue-100 text-blue-700' :
                  v === 'pending' ? 'bg-amber-100 text-amber-700' :
                  'bg-red-100 text-red-700'
                }`}>{v}</span>
              )},
              { key: 'date', label: 'Date' },
            ]}
            data={orders.slice(0, 5)}
            onView={(row) => alert(`View order ${row.id}`)}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
          <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-6 rounded-2xl border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50 transition text-center group">
              <Plus className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition" />
              <p className="font-medium text-slate-900">Add Product</p>
              <p className="text-xs text-slate-500">New menu item</p>
            </button>
            <button className="p-6 rounded-2xl border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50 transition text-center group">
              <Image className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition" />
              <p className="font-medium text-slate-900">Upload Banner</p>
              <p className="text-xs text-slate-500">Homepage banner</p>
            </button>
            <button className="p-6 rounded-2xl border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50 transition text-center group">
              <MessageSquare className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition" />
              <p className="font-medium text-slate-900">Add Testimonial</p>
              <p className="text-xs text-slate-500">Customer review</p>
            </button>
            <button className="p-6 rounded-2xl border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50 transition text-center group">
              <Layers className="w-8 h-8 text-brand-500 mx-auto mb-2 group-hover:scale-110 transition" />
              <p className="font-medium text-slate-900">Cake Options</p>
              <p className="text-xs text-slate-500">Customize builder</p>
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
          <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-brand-600" />
            Categories Overview
          </h3>
          <div className="space-y-3">
            {categories.slice(0, 6).map((cat) => (
              <div key={cat.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition">
                <span className="font-medium text-slate-700">{cat.name}</span>
                <span className="text-sm text-slate-500">{products.filter(p => p.category === cat.name).length} products</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
          <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-brand-600" />
            Recent Testimonials
          </h3>
          <div className="space-y-3">
            {testimonials.slice(0, 4).map((t) => (
              <div key={t.id} className="p-3 rounded-xl bg-slate-50">
                <p className="text-sm text-slate-700 italic">"{t.text.substring(0, 60)}..."</p>
                <p className="text-xs text-slate-500 mt-1">— {t.name} ({t.product})</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
          <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Cake className="w-5 h-5 text-brand-600" />
            Custom Cake Options
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-600">Shapes</span><span className="font-medium">{cakeOptions.shapes?.length || 0}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Sizes</span><span className="font-medium">{cakeOptions.sizes?.length || 0}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Flavors</span><span className="font-medium">{cakeOptions.flavors?.length || 0}</span></div>
            <div className="flex justify-between"><span className="text-slate-600">Decorations</span><span className="font-medium">{cakeOptions.decorations?.length || 0}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsTab({ products, categories, onEdit, onDelete, onAdd }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                           p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => { setEditingProduct(null); setAddProductOpen(true); }}
          className="px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none bg-white"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <DataTable
        columns={[
          { key: 'image', label: 'Image', render: (v) => <img src={v} alt="" className="w-16 h-16 rounded-xl object-cover" /> },
          { key: 'name', label: 'Name' },
          { key: 'category', label: 'Category' },
          { key: 'price', label: 'Price', render: (v) => `₹${v}` },
          { key: 'rating', label: 'Rating', render: (v) => <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" /> {v}</span> },
          { key: 'tags', label: 'Tags', render: (v) => v.map(t => <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-brand-100 text-brand-700 mr-1">{t}</span>) },
        ]}
        data={filteredProducts}
        onEdit={(p) => { setEditingProduct(p); setAddProductOpen(false); }}
        onDelete={onDelete}
        onView={onEdit}
        emptyMessage="No products found"
      />

      <Modal isOpen={addProductOpen || !!editingProduct} onClose={() => { setAddProductOpen(false); setEditingProduct(null); }} title={editingProduct ? 'Edit Product' : 'Add Product'} size="lg">
        <ProductForm
          product={editingProduct}
          categories={categories}
          onSave={(data) => {
            const next = editingProduct
              ? products.map(p => p.id === editingProduct.id ? { ...p, ...data } : p)
              : [...products, { ...data, id: Date.now() }];
            onEdit(next);
            setAddProductOpen(false);
            setEditingProduct(null);
          }}
          onClose={() => { setAddProductOpen(false); setEditingProduct(null); }}
        />
      </Modal>
    </div>
  );
}

function ProductForm({ product, categories, onSave, onClose }) {
  const [form, setForm] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    image: '',
    rating: '4.5',
    reviews: '0',
    tags: '',
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        category: product.category,
        description: product.description,
        price: product.price,
        image: product.image,
        rating: product.rating,
        reviews: product.reviews,
        tags: product.tags.join(', '),
      });
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      price: parseInt(form.price) || 0,
      rating: parseFloat(form.rating) || 0,
      reviews: parseInt(form.reviews) || 0,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      id: product?.id || Date.now(),
    };
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormField label="Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required placeholder="Product name" />
      <FormField label="Category" type="select" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required>
        <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none">
          <option value="">Select category</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
      </FormField>
      <FormField label="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required placeholder="Product description">
        <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" />
      </FormField>
      <div className="grid md:grid-cols-3 gap-4">
        <FormField label="Price (₹)" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required type="number" placeholder="1200" />
        <FormField label="Rating" value={form.rating} onChange={(e) => setForm({...form, rating: e.target.value})} type="number" step="0.1" min="0" max="5" placeholder="4.5" />
        <FormField label="Reviews Count" value={form.reviews} onChange={(e) => setForm({...form, reviews: e.target.value})} type="number" placeholder="0" />
      </div>
      <FormField label="Image URL" value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} required placeholder="https://images.unsplash.com/..." />
      <FormField label="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({...form, tags: e.target.value})} placeholder="Chocolate, Premium, Birthday" />
      <div className="flex gap-3 pt-4">
        <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Cancel</button>
        <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> {product ? 'Update' : 'Create'}</button>
      </div>
    </form>
  );
}

function CategoriesTab({ categories, onEdit, onDelete, onAdd }) {
  const [addCategoryOpen, setAddCategoryOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button onClick={() => { setEditingCategory(null); setAddCategoryOpen(true); }} className="px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"><Plus className="w-5 h-5" /> Add Category</button>
      </div>
      <DataTable
        columns={[
          { key: 'image', label: 'Image', render: (v) => <img src={v} alt="" className="w-20 h-16 rounded-xl object-cover" /> },
          { key: 'name', label: 'Name' },
          { key: 'description', label: 'Description', render: (v) => v.substring(0, 50) + '...' },
        ]}
        data={categories}
        onEdit={(c) => { setEditingCategory(c); setAddCategoryOpen(false); }}
        onDelete={onDelete}
        emptyMessage="No categories found"
      />

      <Modal isOpen={addCategoryOpen || !!editingCategory} onClose={() => { setAddCategoryOpen(false); setEditingCategory(null); }} title={editingCategory ? 'Edit Category' : 'Add Category'} size="lg">
        <CategoryForm
          category={editingCategory}
          onSave={(data) => {
            const next = editingCategory
              ? categories.map(c => c.id === editingCategory.id ? { ...c, ...data } : c)
              : [...categories, { ...data, id: data.name.toLowerCase().replace(/\s+/g, '-') }];
            onEdit(next);
            setAddCategoryOpen(false);
            setEditingCategory(null);
          }}
          onClose={() => { setAddCategoryOpen(false); setEditingCategory(null); }}
        />
      </Modal>
    </div>
  );
}

function CategoryForm({ category, onSave, onClose }) {
  const [form, setForm] = useState({ name: '', description: '', image: '' });
  useEffect(() => { if (category) setForm({ name: category.name, description: category.description, image: category.image }); }, [category]);
  const handleSubmit = (e) => { e.preventDefault(); onSave({ ...form, id: category?.id || category?.name?.toLowerCase().replace(/\s+/g, '-') }); };
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FormField label="Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
      <FormField label="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} required><textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
      <FormField label="Image URL" value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} required />
      <div className="flex gap-3 pt-4"><button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Cancel</button><button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> {category ? 'Update' : 'Create'}</button></div>
    </form>
  );
}

function CustomCakeTab({ cakeOptions, onSave }) {
  const [activeSection, setActiveSection] = useState('shapes');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const sections = [
    { id: 'shapes', label: 'Shapes', icon: 'Cake' },
    { id: 'sizes', label: 'Sizes', icon: 'Layers' },
    { id: 'tiers', label: 'Tiers', icon: 'Crown' },
    { id: 'flavors', label: 'Flavors', icon: 'Sparkles' },
    { id: 'frostings', label: 'Frostings', icon: 'Palette' },
    { id: 'frostingColors', label: 'Frosting Colors', icon: 'Palette' },
    { id: 'decorations', label: 'Decorations', icon: 'Gift' },
  ];

  const items = cakeOptions[activeSection] || [];

  const handleAdd = () => {
    setFormData({ id: '', name: '', price: 0, description: '', color: '#f8d0d8' });
    setEditingItem({ isNew: true });
  };

  const handleEdit = (item) => {
    setFormData({ ...item });
    setEditingItem({ isNew: false, id: item.id });
  };

  const handleDelete = (id) => {
    if (confirm('Delete this option?')) {
      const updated = { ...cakeOptions, [activeSection]: items.filter(i => i.id !== id) };
      onSave(updated);
    }
  };

  const handleSaveItem = () => {
    const newItem = { ...formData, price: parseInt(formData.price) || 0 };
    if (!newItem.id) newItem.id = newItem.name.toLowerCase().replace(/\s+/g, '-');
    const updatedItems = editingItem.isNew
      ? [...items, newItem]
      : items.map(i => i.id === editingItem.id ? newItem : i);
    onSave({ ...cakeOptions, [activeSection]: updatedItems });
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => { setActiveSection(s.id); setEditingItem(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              activeSection === s.id
                ? 'bg-brand-500 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-brand-100'
            }`}
          >
            <IconComponent name={s.icon} className="w-4 h-4 inline mr-1" />
            {s.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-lg text-slate-900 capitalize">{activeSection}</h3>
          <button onClick={handleAdd} className="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition flex items-center gap-2"><Plus className="w-4 h-4" /> Add</button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.id} className="p-4 rounded-xl border-2 border-slate-200 hover:border-brand-300 transition">
              {item.color && <div className="w-8 h-8 rounded-full border-2 border-slate-300 mb-2" style={{ backgroundColor: item.color }} />}
              <p className="font-medium text-slate-900">{item.name}</p>
              <p className="text-sm text-brand-600 font-semibold">₹{item.price}</p>
              {item.description && <p className="text-xs text-slate-500 mt-1">{item.description}</p>}
              <div className="flex gap-2 mt-3">
                <button onClick={() => handleEdit(item)} className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100 transition">Edit</button>
                <button onClick={() => handleDelete(item.id)} className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-700 hover:bg-red-100 transition">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!editingItem} onClose={() => setEditingItem(null)} title={editingItem?.isNew ? 'Add Option' : 'Edit Option'} size="md">
        <div className="space-y-4">
          <FormField label="ID (auto-generated if empty)" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} />
          <FormField label="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <FormField label="Price (₹)" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} type="number" />
          {activeSection === 'frostingColors' && (
            <FormField label="Color" value={formData.color} onChange={(e) => setFormData({...formData, color: e.target.value})} type="color" />
          )}
          {activeSection !== 'tiers' && activeSection !== 'frostingColors' && (
            <FormField label="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}><textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
          )}
          <div className="flex gap-3 pt-2">
            <button onClick={() => setEditingItem(null)} className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Cancel</button>
            <button onClick={handleSaveItem} className="flex-1 px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function HomeContentTab({ homeContent, onSave }) {
  const [activeSection, setActiveSection] = useState('hero');

  const sections = [
    { id: 'hero', label: 'Hero Section', icon: 'Sparkles' },
    { id: 'about', label: 'About Section', icon: 'Heart' },
    { id: 'features', label: 'Features', icon: 'Zap' },
    { id: 'cta', label: 'CTA Section', icon: 'ArrowRight' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 mb-6">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              activeSection === s.id ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-brand-100'
            }`}
          >
            <IconComponent name={s.icon} className="w-4 h-4 inline mr-1" />
            {s.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        {activeSection === 'hero' && (
          <div className="space-y-4 max-w-3xl">
            <FormField label="Title" value={homeContent.hero?.title || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, title: e.target.value}})} />
            <FormField label="Subtitle" value={homeContent.hero?.subtitle || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, subtitle: e.target.value}})}><textarea value={homeContent.hero?.subtitle || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, subtitle: e.target.value}})} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
            <FormField label="CTA Text" value={homeContent.hero?.ctaText || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, ctaText: e.target.value}})} />
            <FormField label="CTA Link" value={homeContent.hero?.ctaLink || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, ctaLink: e.target.value}})} />
            <FormField label="Background Image URL" value={homeContent.hero?.backgroundImage || ''} onChange={(e) => onSave({...homeContent, hero: {...homeContent.hero, backgroundImage: e.target.value}})} />
          </div>
        )}

        {activeSection === 'about' && (
          <div className="space-y-4 max-w-3xl">
            <FormField label="Title" value={homeContent.about?.title || ''} onChange={(e) => onSave({...homeContent, about: {...homeContent.about, title: e.target.value}})} />
            <FormField label="Description" value={homeContent.about?.description || ''} onChange={(e) => onSave({...homeContent, about: {...homeContent.about, description: e.target.value}})}><textarea value={homeContent.about?.description || ''} onChange={(e) => onSave({...homeContent, about: {...homeContent.about, description: e.target.value}})} rows={4} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
            <FormField label="Image URL" value={homeContent.about?.image || ''} onChange={(e) => onSave({...homeContent, about: {...homeContent.about, image: e.target.value}})} />
            <h4 className="font-medium text-slate-900 mt-4 mb-2">Stats</h4>
            <div className="grid md:grid-cols-2 gap-4">
              {(homeContent.about?.stats || []).map((stat, i) => (
                <div key={i} className="grid md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
                  <FormField label="Label" value={stat.label} onChange={(e) => { const s = [...(homeContent.about.stats||[])]; s[i] = {...s[i], label: e.target.value}; onSave({...homeContent, about: {...homeContent.about, stats: s}}); }} />
                  <FormField label="Value" value={stat.value} onChange={(e) => { const s = [...(homeContent.about.stats||[])]; s[i] = {...s[i], value: e.target.value}; onSave({...homeContent, about: {...homeContent.about, stats: s}}); }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'features' && (
          <div className="space-y-4 max-w-3xl">
            {(homeContent.features || []).map((feat, i) => (
              <div key={i} className="p-4 border-2 border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-slate-900">Feature {i + 1}</h4>
                  <button onClick={() => { const f = [...(homeContent.features||[])]; f.splice(i,1); onSave({...homeContent, features: f}); }} className="text-red-500 hover:text-red-700"><Trash2 className="w-5 h-5" /></button>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <FormField label="Icon Name" value={feat.icon} onChange={(e) => { const f = [...(homeContent.features||[])]; f[i] = {...f[i], icon: e.target.value}; onSave({...homeContent, features: f}); }} />
                  <FormField label="Title" value={feat.title} onChange={(e) => { const f = [...(homeContent.features||[])]; f[i] = {...f[i], title: e.target.value}; onSave({...homeContent, features: f}); }} />
                </div>
                <FormField label="Description" value={feat.description} onChange={(e) => { const f = [...(homeContent.features||[])]; f[i] = {...f[i], description: e.target.value}; onSave({...homeContent, features: f}); }}><textarea value={feat.description} onChange={(e) => { const f = [...(homeContent.features||[])]; f[i] = {...f[i], description: e.target.value}; onSave({...homeContent, features: f}); }} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
              </div>
            ))}
            <button onClick={() => onSave({...homeContent, features: [...(homeContent.features||[]), {icon: 'Heart', title: 'New Feature', description: 'Description here'}]})} className="px-4 py-2 rounded-xl border-2 border-brand-300 text-brand-700 hover:bg-brand-50 transition flex items-center gap-2"><Plus className="w-4 h-4" /> Add Feature</button>
          </div>
        )}

        {activeSection === 'cta' && (
          <div className="space-y-4 max-w-3xl">
            <FormField label="Title" value={homeContent.cta?.title || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, title: e.target.value}})} />
            <FormField label="Subtitle" value={homeContent.cta?.subtitle || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, subtitle: e.target.value}})}><textarea value={homeContent.cta?.subtitle || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, subtitle: e.target.value}})} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
            <div className="grid md:grid-cols-2 gap-4">
              <FormField label="Primary Button Text" value={homeContent.cta?.primaryText || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, primaryText: e.target.value}})} />
              <FormField label="Primary Button Link" value={homeContent.cta?.primaryLink || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, primaryLink: e.target.value}})} />
              <FormField label="Secondary Button Text" value={homeContent.cta?.secondaryText || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, secondaryText: e.target.value}})} />
              <FormField label="Secondary Button Link" value={homeContent.cta?.secondaryLink || ''} onChange={(e) => onSave({...homeContent, cta: {...homeContent.cta, secondaryLink: e.target.value}})} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BannersTab({ banners, onSave, onDelete, onAdd }) {
  const [editingBanner, setEditingBanner] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button onClick={() => setEditingBanner({ isNew: true })} className="px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"><Plus className="w-5 h-5" /> Add Banner</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banners.map((banner) => (
          <div key={banner.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-brand-50">
            <img src={banner.image} alt={banner.title} className="w-full h-40 object-cover" />
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-slate-900">{banner.title}</h4>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${banner.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>{banner.active ? 'Active' : 'Inactive'}</span>
              </div>
              <p className="text-sm text-slate-500">{banner.subtitle}</p>
              <p className="text-xs text-slate-400">Position: {banner.position}</p>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setEditingBanner({ isNew: false, ...banner })} className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100 transition">Edit</button>
                <button onClick={() => onDelete(banner)} className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-700 hover:bg-red-100 transition">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!editingBanner} onClose={() => setEditingBanner(null)} title={editingBanner?.isNew ? 'Add Banner' : 'Edit Banner'} size="lg">
        <BannerForm banner={editingBanner} onSave={onSave} onClose={() => setEditingBanner(null)} />
      </Modal>
    </div>
  );
}

function BannerForm({ banner, onSave, onClose }) {
  const [form, setForm] = useState({ title: '', subtitle: '', image: '', link: '', active: true, position: 'hero' });
  useEffect(() => { if (banner && !banner.isNew) setForm({ title: banner.title, subtitle: banner.subtitle, image: banner.image, link: banner.link, active: banner.active, position: banner.position }); else setForm({ title: '', subtitle: '', image: '', link: '', active: true, position: 'hero' }); }, [banner]);
  const handleSubmit = (e) => { e.preventDefault(); onSave({ ...form, id: banner?.id || Date.now() }); };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Title" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
      <FormField label="Subtitle" value={form.subtitle} onChange={(e) => setForm({...form, subtitle: e.target.value})} />
      <FormField label="Image URL" value={form.image} onChange={(e) => setForm({...form, image: e.target.value})} required />
      <FormField label="Link" value={form.link} onChange={(e) => setForm({...form, link: e.target.value})} placeholder="/custom-cake" />
      <div className="grid md:grid-cols-2 gap-4">
        <FormField label="Position" type="select" value={form.position} onChange={(e) => setForm({...form, position: e.target.value})}><select value={form.position} onChange={(e) => setForm({...form, position: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none"><option value="hero">Hero</option><option value="banner">Banner</option><option value="promo">Promo</option></select></FormField>
        <div className="flex items-center gap-3 pt-5"><input type="checkbox" id="active" checked={form.active} onChange={(e) => setForm({...form, active: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" /><label htmlFor="active" className="font-medium text-slate-700">Active</label></div>
      </div>
      <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Cancel</button><button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> Save</button></div>
    </form>
  );
}

function ImageUploadTab({ onSaveImages, onDeleteImages }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletePath, setDeletePath] = useState('');

  useEffect(() => {
    async function loadImages() {
      if (!hasSupabase) {
        setImages([]);
        return;
      }
      try {
        const listed = await listImages();
        setImages(listed);
      } catch (err) {
        console.error('Failed to load images:', err);
        setImages([]);
      }
    }
    loadImages();
  }, [hasSupabase]);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    try {
      const path = await uploadImage(selectedFile);
      if (path) {
        const url = await getPublicUrl(path);
        const newImage = {
          id: crypto.randomUUID(),
          file_name: selectedFile.name,
          path,
          url,
          upload_date: new Date().toISOString(),
          file_size: selectedFile.size,
          image_type: 'product',
        };
        await onSaveImages([newImage]);
        setSelectedFile(null);
        // Refresh the image list
        const listed = await listImages();
        setImages(listed);
      }
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (path) => {
    if (confirm('Delete this image?')) {
      setDeleting(true);
      try {
        await deleteImage(path);
        await onDeleteImages(path);
        const listed = await listImages();
        setImages(listed);
      } catch (err) {
        console.error('Delete failed:', err);
      } finally {
        setDeleting(false);
      }
    }
  };

  const getPublicUrl = async (path) => {
    if (!hasSupabase) return '';
    return supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div>
          <label className="px-4 py-3 rounded-xl border-2 border-slate-300 cursor-pointer bg-slate-50 transition">
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
            <div className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-brand-500" />
              <span className="font-medium text-slate-700">Upload Product Image</span>
            </div>
          </label>
        </div>
        <button
          onClick={() => document.querySelector('input[type="file"]').click()}
          className="px-4 py-2 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"
          disabled={uploading}
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : ''}
          Upload
        </button>
      </div>

      {uploading && (
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-slate-500">Uploading image...</p>
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <h3 className="font-display text-lg text-slate-900 mb-4 flex items-center gap-2">
          <Image className="w-5 h-5 text-brand-600" /> Uploaded Images
        </h3>

        {images.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No images uploaded yet</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {images.map((img) => (
              <div
                key={img.path}
                className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col items-center height-full"
              >
                <img
                  src={img.url}
                  alt={img.path}
                  className="w-full h-40 object-cover rounded-xl mb-3"
                />
                <div className="text-sm text-slate-600 truncate max-w-full">{img.path.substring(0, 30)}...</div>
                <button
                  onClick={() => setDeletePath(img.path)}
                  className="mt-2 text-red-500 hover:text-red-700 text-xs font-medium"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        {deletePath && (
          <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200">
            <p className="text-red-600">Are you sure you want to delete <strong>{deletePath}</strong>?</p>
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => {
                  setDeletePath('');
                }}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-red-300 text-red-600 hover:bg-red-50 transition cancel">
                Cancel
              </button>
              <button
                onClick={() => {
                  handleDelete(deletePath);
                  setDeletePath('');
                }}
                className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition flex items-center justify-center gap-2 shadow-lg shadow-red-500/20">
                <Trash2 className="w-4 h-5" /> Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TestimonialsTab({ testimonials, products, onSave, onDelete, onAdd }) {
  const [editing, setEditing] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button onClick={() => setEditing({ isNew: true })} className="px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"><Plus className="w-5 h-5" /> Add Testimonial</button>
      </div>

      <DataTable
        columns={[
          { key: 'name', label: 'Customer' },
          { key: 'product', label: 'Product' },
          { key: 'rating', label: 'Rating', render: (v) => <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-current" /> {v}/5</span> },
          { key: 'text', label: 'Testimonial', render: (v) => v.substring(0, 80) + '...' },
        ]}
        data={testimonials}
        onEdit={(t) => setEditing({ isNew: false, ...t })}
        onDelete={onDelete}
        emptyMessage="No testimonials yet"
      />

      <Modal isOpen={!!editing} onClose={() => setEditing(null)} title={editing?.isNew ? 'Add Testimonial' : 'Edit Testimonial'} size="md">
        <TestimonialForm testimonial={editing} products={products} onSave={onSave} onClose={() => setEditing(null)} />
      </Modal>
    </div>
  );
}

function TestimonialForm({ testimonial, products, onSave, onClose }) {
  const [form, setForm] = useState({ name: '', text: '', rating: 5, product: '' });
  useEffect(() => { if (testimonial && !testimonial.isNew) setForm({ name: testimonial.name, text: testimonial.text, rating: testimonial.rating, product: testimonial.product }); }, [testimonial]);
  const handleSubmit = (e) => { e.preventDefault(); onSave({ ...form, id: testimonial?.id || Date.now() }); };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Customer Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
      <FormField label="Product" type="select" value={form.product} onChange={(e) => setForm({...form, product: e.target.value})} required><select value={form.product} onChange={(e) => setForm({...form, product: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none"><option value="">Select product</option>{products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}</select></FormField>
      <FormField label="Rating" type="number" value={form.rating} onChange={(e) => setForm({...form, rating: parseInt(e.target.value)})} min="1" max="5" />
      <FormField label="Testimonial Text" value={form.text} onChange={(e) => setForm({...form, text: e.target.value})} required><textarea value={form.text} onChange={(e) => setForm({...form, text: e.target.value})} rows={4} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
      <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Cancel</button><button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> Save</button></div>
    </form>
  );
}

function OrdersTab({ orders, onUpdateStatus }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [viewOrder, setViewOrder] = useState(null);

  const statusOptions = ['Pending Confirmation', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const normalizedStatusFilter = statusFilter === 'all' ? statusFilter :
    (statusFilter === 'Pending Confirmation' ? 'Pending Confirmation' : statusFilter);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = (o.customer || '').toLowerCase().includes(search.toLowerCase()) ||
                           (o.id || '').toLowerCase().includes(search.toLowerCase()) ||
                           (o.email || '').toLowerCase().includes(search.toLowerCase());
      const oStatus = o.status || 'Pending Confirmation';
      const matchesStatus = normalizedStatusFilter === 'all' || oStatus === normalizedStatusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const getBadgeClass = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-700';
      case 'Processing': return 'bg-blue-100 text-blue-700';
      case 'Shipped': return 'bg-purple-100 text-purple-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-amber-100 text-amber-700';
    }
  };

  const handleView = (o) => setViewOrder(o);
  const handleClose = () => setViewOrder(null);

  const handleSaveDetails = (e) => {
    e.preventDefault();
    if (!viewOrder) return;
    const ref = viewOrder.reference || viewOrder.id;
    const form = new FormData(e.target);
    const updates = {
      status: form.get('status'),
      payment_status: form.get('payment_status'),
      payment_method: form.get('payment_method'),
      payment_reference: form.get('payment_reference'),
      internal_notes: form.get('internal_notes'),
    };
    onUpdateStatus({ reference: ref, status: updates.status, ...updates });
    setViewOrder(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none bg-white w-full sm:w-auto">
          <option value="all">All Statuses</option>
          {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <DataTable
        columns={[
          { key: 'id', label: 'Order ID' },
          { key: 'customer', label: 'Customer' },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'total', label: 'Total', render: (v) => `₹${v.toLocaleString()}` },
          { key: 'status', label: 'Status', render: (v) => {
            const dbStatus = v || 'Pending Confirmation';
            return (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeClass(dbStatus)}`}>
                {dbStatus}
              </span>
            );
          }},
          { key: 'date', label: 'Date' },
        ]}
        data={filteredOrders}
        onView={handleView}
        onDelete={(o) => { if (confirm(`Delete order ${o.id}?`)) alert('Delete functionality would be implemented here'); }}
        emptyMessage="No orders found"
      />

      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="font-display text-lg text-slate-900">Order #{viewOrder.reference || viewOrder.id}</h3>
              <button onClick={handleClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveDetails} className="p-6 space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="col-span-3 md:col-span-2">
                  <div className="flex justify-between items-start border-b pb-4 mb-4">
                    <div>
                      <h4 className="font-medium text-slate-900">{viewOrder.customer_name || viewOrder.customer}</h4>
                      <p className="text-sm text-slate-500">{viewOrder.customer_email || viewOrder.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">₹{(viewOrder.total || viewOrder.grand_total || viewOrder.total_price || 0).toLocaleString()}</p>
                      <p className="text-xs text-slate-400">Placed {viewOrder.created_at ? new Date(viewOrder.created_at).toLocaleDateString() : ''}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-600 uppercase">Status</span>
                    <select name="status" className="w-full p-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-500 outline-none">
                      {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-600 uppercase">Payment Status</span>
                    <select name="payment_status" className="w-full p-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-500 outline-none">
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                      <option value="partially_paid">Partially Paid</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-600 uppercase">Payment Method</span>
                    <select name="payment_method" className="w-full p-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-500 outline-none">
                      <option value="cod">Cash on Delivery</option>
                      <option value="upi">UPI</option>
                      <option value="card">Card</option>
                      <option value="bank_transfer">Bank Transfer</option>
                    </select>
                  </div>
                </div>

                <div className="col-span-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-600 uppercase">Payment Reference</span>
                    <input name="payment_reference" type="text" defaultValue={viewOrder.payment_reference || ''} className="w-full p-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-500 outline-none" placeholder="Transaction ID..." />
                  </div>
                </div>

                <div className="col-span-3 bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium text-amber-800">Internal Notes (Admin Only)</h4>
                      <p className="text-xs text-amber-700">Visible only to administrators. Never shared with customers.</p>
                    </div>
                  </div>
                  <textarea name="internal_notes" defaultValue={viewOrder.internal_notes || ''} rows="3" className="w-full mt-2 p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none bg-white text-sm" placeholder="Internal notes for this order..." />
                </div>

                <div className="col-span-3">
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Order Items</h4>
                  <div className="space-y-3">
                    {(viewOrder.items || []).map((item, idx) => (
                      <div key={idx} className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <img src={item.image || ''} alt={item.name} className="w-16 h-16 rounded object-cover" />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-slate-900">{item.name || item.product_name}</h4>
                          <p className="text-xs text-slate-600">Qty: {item.quantity}</p>
                          <p className="text-xs text-slate-600">₹{item.price || item.unit_price}</p>
                          {(item.variants || []).length > 0 && (
                            <p className="text-xs text-brand-600 font-medium">Variants: {(item.variants).map(v => v.label).join(', ')}</p>
                          )}
                          {(item.addons || []).length > 0 && (
                            <p className="text-xs text-amber-600 font-medium">Add-ons: {(item.addons).map(a => a.label).join(', ')}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-3 md:col-span-2">
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Delivery Details</h4>
                  <p className="text-sm text-slate-600">{viewOrder.delivery_address || viewOrder.address}</p>
                  <p className="text-sm text-slate-600">{viewOrder.delivery_city || viewOrder.city}</p>
                  <p className="text-sm text-slate-600">{viewOrder.delivery_pincode || viewOrder.pincode}</p>
                  <p className="text-sm text-slate-600">{viewOrder.delivery_date || viewOrder.deliveryDate}</p>
                  <p className="text-sm text-slate-600">{viewOrder.delivery_slot || viewOrder.timeSlot}</p>
                </div>

                <div className="col-span-3 md:col-span-1">
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Customer Phone</h4>
                  <p className="text-sm text-slate-600">{viewOrder.customer_phone || viewOrder.phone}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <button type="submit" className="px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20">
                  <Save className="w-5 h-5" /> Save Order Details
                </button>
                <button type="button" onClick={handleClose} className="ml-3 px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsTab({ onSaveSettings }) {
  const [settings, setSettings] = useState({
    siteName: 'Alisha Home Baker',
    siteDescription: 'Premium handcrafted cakes for every occasion',
    contactEmail: 'hello@alishahomebaker.com',
    contactPhone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    address: '123 Bakery Lane, Bangalore, Karnataka 560001',
    currency: 'INR',
    taxRate: 0,
    deliveryCharge: 40,
    minOrderAmount: 1000,
    serviceablePins: '',
    deliverySlots: '',
    enableCustomCakes: true,
    enableReviews: true,
    maintenanceMode: false,
  });

  return (
    <div className="max-w-3xl space-y-8">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <h3 className="font-display text-lg text-slate-900 mb-6 flex items-center gap-2"><Settings className="w-5 h-5 text-brand-600" /> General Settings</h3>
        <div className="space-y-4">
          <FormField label="Site Name" value={settings.siteName} onChange={(e) => setSettings({...settings, siteName: e.target.value})} />
          <FormField label="Site Description" value={settings.siteDescription} onChange={(e) => setSettings({...settings, siteDescription: e.target.value})}><textarea value={settings.siteDescription} onChange={(e) => setSettings({...settings, siteDescription: e.target.value})} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
          <FormField label="Contact Email" value={settings.contactEmail} onChange={(e) => setSettings({...settings, contactEmail: e.target.value})} type="email" />
          <FormField label="Contact Phone" value={settings.contactPhone} onChange={(e) => setSettings({...settings, contactPhone: e.target.value})} />
          <FormField label="WhatsApp Business Number" value={settings.whatsapp} onChange={(e) => setSettings({...settings, whatsapp: e.target.value})} placeholder="+91 98765 43210" />
          <FormField label="Address" value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})}><textarea value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} rows={2} className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" /></FormField>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <h3 className="font-display text-lg text-slate-900 mb-6 flex items-center gap-2"><DollarSign className="w-5 h-5 text-brand-600" /> Pricing & Currency</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <FormField label="Currency" value={settings.currency} onChange={(e) => setSettings({...settings, currency: e.target.value})} />
          <FormField label="Tax Rate (%)" value={settings.taxRate} onChange={(e) => setSettings({...settings, taxRate: parseFloat(e.target.value) || 0})} type="number" step="0.1" />
          <FormField label="Delivery Charge" value={settings.deliveryCharge} onChange={(e) => setSettings({...settings, deliveryCharge: parseInt(e.target.value) || 0})} type="number" />
          <FormField label="Min Order Amount (Free Delivery)" value={settings.minOrderAmount} onChange={(e) => setSettings({...settings, minOrderAmount: parseInt(e.target.value) || 0})} type="number" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <h3 className="font-display text-lg text-slate-900 mb-6 flex items-center gap-2"><MapPin className="w-5 h-5 text-brand-600" /> Delivery Settings</h3>
        <div className="space-y-4">
          <FormField label="Serviceable PIN Codes" value={settings.serviceablePins} onChange={(e) => setSettings({...settings, serviceablePins: e.target.value})} placeholder="560001, 560002" />
          <FormField label="Delivery Slots" value={settings.deliverySlots} onChange={(e) => setSettings({...settings, deliverySlots: e.target.value})} placeholder="9:00 AM - 11:00 AM, 11:00 AM - 1:00 PM" />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
        <h3 className="font-display text-lg text-slate-900 mb-6 flex items-center gap-2"><Shield className="w-5 h-5 text-brand-600" /> Feature Toggles</h3>
        <div className="space-y-4">
          {[
            { key: 'enableCustomCakes', label: 'Enable Custom Cake Builder', desc: 'Allow customers to build custom cakes' },
            { key: 'enableReviews', label: 'Enable Product Reviews', desc: 'Show reviews on product pages' },
            { key: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Show maintenance page to visitors' },
          ].map((f) => (
            <div key={f.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="font-medium text-slate-900">{f.label}</p>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={settings[f.key]} onChange={(e) => setSettings({...settings, [f.key]: e.target.checked})} className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={() => onSaveSettings(settings)} className="px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center gap-2 shadow-lg shadow-brand-500/20"><Save className="w-5 h-5" /> Save Settings</button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cakeOptions, setCakeOptions] = useState({});
  const [homeContent, setHomeContent] = useState({});
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (hasSupabase) {
        const { data } = await supabase.auth.getSession();
        if (alive && data?.session) setIsAuthenticated(true);
      } else {
        const auth = localStorage.getItem(STORAGE_KEYS.AUTH);
        if (auth) {
          try {
            const parsed = JSON.parse(auth);
            if (parsed.token) setIsAuthenticated(true);
          } catch {}
        }
      }
    })();
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    let alive = true;
    (async () => {
      const [p, c, t, o] = await Promise.all([
        fetchProducts().catch(() => getFromStorage(STORAGE_KEYS.PRODUCTS, [])),
        fetchCategories().catch(() => getFromStorage(STORAGE_KEYS.CATEGORIES, [])),
        fetchTestimonials().catch(() => getFromStorage(STORAGE_KEYS.TESTIMONIALS, [])),
        fetchOrders().catch(() => getFromStorage(STORAGE_KEYS.ORDERS, defaultOrders)),
      ]);
      if (!alive) return;
      setProducts(p);
      setCategories(c);
      setTestimonials(t);
      setOrders(o && o.length ? o : getFromStorage(STORAGE_KEYS.ORDERS, defaultOrders));
      setCakeOptions(getFromStorage(STORAGE_KEYS.CAKE_OPTIONS, {}));
      setHomeContent(getFromStorage(STORAGE_KEYS.HOME_CONTENT, defaultHomeContent));
      setBanners(getFromStorage(STORAGE_KEYS.BANNERS, defaultBanners));
    })();
    return () => { alive = false; };
  }, [isAuthenticated]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = async () => {
    if (hasSupabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    }
    setIsAuthenticated(false);
  };

  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    saveToStorage(STORAGE_KEYS.PRODUCTS, newProducts);
    saveProductsToDb(newProducts).catch(() => {});
  };
  const saveCategories = (newCategories) => { setCategories(newCategories); saveToStorage(STORAGE_KEYS.CATEGORIES, newCategories); };
  const saveTestimonials = (newTestimonials) => { setTestimonials(newTestimonials); saveToStorage(STORAGE_KEYS.TESTIMONIALS, newTestimonials); };
  const saveOrders = (newOrders) => { setOrders(newOrders); saveToStorage(STORAGE_KEYS.ORDERS, newOrders); };
  const saveCakeOptions = (newOptions) => { setCakeOptions(newOptions); saveToStorage(STORAGE_KEYS.CAKE_OPTIONS, newOptions); };
  const saveHomeContent = (newContent) => { setHomeContent(newContent); saveToStorage(STORAGE_KEYS.HOME_CONTENT, newContent); };
  const saveBanners = (newBanners) => { setBanners(newBanners); saveToStorage(STORAGE_KEYS.BANNERS, newBanners); };
  const saveImages = async (newImages) => {
  await saveImagesToDb(newImages);
  setImages(prev => [...prev, ...newImages]);
};

  const deleteImages = async (path) => {
    await deleteImagesFromDb([path]);
    setImages(prev => prev.filter(img => img.path !== path));
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab products={products} categories={categories} testimonials={testimonials} orders={orders} cakeOptions={cakeOptions} homeContent={homeContent} banners={banners} />;
      case 'products':
        return <ProductsTab products={products} categories={categories} onEdit={(p) => { saveProducts(products.map(x => x.id === p.id ? p : x)); }} onDelete={(p) => { if (confirm(`Delete ${p.name}?`)) saveProducts(products.filter(x => x.id !== p.id)); }} onAdd={() => { saveProducts([...products]); }} />;
      case 'categories':
        return <CategoriesTab categories={categories} onEdit={(c) => { saveCategories(categories.map(x => x.id === c.id ? c : x)); }} onDelete={(c) => { if (confirm(`Delete ${c.name}?`)) saveCategories(categories.filter(x => x.id !== c.id)); }} onAdd={() => { saveCategories([...categories]); }} />;
      case 'custom-cake':
        return <CustomCakeTab cakeOptions={cakeOptions} onSave={saveCakeOptions} />;
      case 'home':
        return <HomeContentTab homeContent={homeContent} onSave={saveHomeContent} />;
      case 'banners':
        return <BannersTab banners={banners} onSave={saveBanners} onDelete={(b) => { if (confirm(`Delete ${b.title}?`)) saveBanners(banners.filter(x => x.id !== b.id)); }} onAdd={() => { /* add logic */ }} />;
      case 'testimonials':
        return <TestimonialsTab testimonials={testimonials} products={products} onSave={saveTestimonials} onDelete={(t) => { if (confirm(`Delete testimonial?`)) saveTestimonials(testimonials.filter(x => x.id !== t.id)); }} onAdd={() => { /* add logic */ }} />;
      case 'orders':
        return <OrdersTab orders={orders} onUpdateStatus={(o) => {
          const updates = {
            status: o.status,
            payment_status: o.payment_status,
            payment_method: o.payment_method,
            payment_reference: o.payment_reference,
            internal_notes: o.internal_notes,
          };
          saveOrders(orders.map(x => (x.id === o.reference || x.reference === o.reference) ? { ...x, ...updates } : x));
          updateOrderDetails(o.reference, updates).catch(() => {});
        }} />;
      case 'settings':
        return <SettingsTab onSaveSettings={async (s) => {
          saveToStorage(STORAGE_KEYS.SETTINGS, s);
          if (hasSupabase) await saveSiteSettingsToDb(s);
          alert('Settings saved!');
        }} />;
      case 'images':
        return <ImageUploadTab onSaveImages={saveImages} onDeleteImages={deleteImages} />;
      default:
        return <OverviewTab products={products} categories={categories} testimonials={testimonials} orders={orders} cakeOptions={cakeOptions} homeContent={homeContent} banners={banners} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout} />
      <div className="lg:pl-64">
        <Header activeTab={activeTab} onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-6 lg:p-8">
          {renderTab()}
        </main>
      </div>

      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 lg:hidden z-50"
          onClick={() => setSidebarOpen(false)}
        >
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="w-64 bg-white h-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setSidebarOpen(false); }} onLogout={handleLogout} />
          </motion.aside>
        </motion.div>
      )}
    </div>
  );
}