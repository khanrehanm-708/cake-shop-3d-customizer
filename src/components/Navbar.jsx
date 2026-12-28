import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X as XIcon, ShoppingBag, Cake, LayoutDashboard, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();

  // Hide navbar on admin page since AdminDashboard has its own header
  if (location.pathname === '/admin') {
    return null;
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const auth = localStorage.getItem('alisha_admin_auth');
    if (auth) {
      try {
        const parsed = JSON.parse(auth);
        setIsAdmin(!!parsed.token);
      } catch {}
    }
    window.addEventListener('storage', () => {
      const auth = localStorage.getItem('alisha_admin_auth');
      if (auth) {
        try {
          const parsed = JSON.parse(auth);
          setIsAdmin(!!parsed.token);
        } catch {}
      } else {
        setIsAdmin(false);
      }
    });
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Our Menu' },
    { to: '/custom-cake', label: 'Custom Cake' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('alisha_admin_auth');
    setIsAdmin(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-md py-3' : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg"
            >
              <Cake className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h1 className="font-display text-xl text-slate-900">
                Alisha <span className="text-brand-600">Home Baker</span>
              </h1>
              <p className="text-xs text-slate-500">Premium Cakes & Desserts</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors relative group ${
                  location.pathname === link.to ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
                }`}
              >
                {link.label}
                <motion.span
                  className="absolute bottom-[-5px] left-0 w-full h-0.5 bg-brand-400 origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: location.pathname === link.to ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors relative group flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-4 h-4" />
                Admin
                <motion.span
                  className="absolute bottom-[-5px] left-0 w-full h-0.5 bg-brand-400 origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: location.pathname === '/admin' ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            )}
          </div>

          {/* Right side - Cart */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="relative p-2 group"
              aria-label="Cart"
            >
              <ShoppingBag className="w-6 h-6 text-slate-600 group-hover:text-brand-600 transition-colors" aria-hidden="true" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <Link
              to="/custom-cake"
              className="hidden md:inline-flex px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition shadow-lg hover:shadow-xl"
            >
              Build Your Cake
            </Link>

            {isAdmin && (
              <button
                onClick={handleLogout}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-slate-600"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-slate-600 hover:text-brand-600"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/custom-cake"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 rounded-lg bg-brand-600 text-white font-medium"
              >
                Build Your Cake
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}