import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, ShoppingBag, Trash2, Plus, Minus, Check, Truck, Clock, MapPin,
  Calendar, Cake, Lock, Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder, fetchSiteSettings } from '../lib/data.js';

const TIME_SLOTS = [
  '9:00 AM - 11:00 AM',
  '11:00 AM - 1:00 PM',
  '1:00 PM - 3:00 PM',
  '3:00 PM - 5:00 PM',
  '5:00 PM - 7:00 PM',
  '7:00 PM - 9:00 PM',
];


export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    date: new Date().toISOString().split('T')[0],
    slot: '',
    notes: '',
  });

  const deliveryFee = settings
  ? (cartTotal === 0 ? 0 : cartTotal >= Number(settings.minOrderAmount || 1000) ? 0 : Number(settings.deliveryCharge || 40))
  : (cartTotal === 0 ? 0 : cartTotal >= 1000 ? 0 : 40);
  const grandTotal = cartTotal + deliveryFee;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const [submitting, setSubmitting] = useState(false);
  const [settings, setSettings] = useState(null);
  useEffect(() => { fetchSiteSettings().then((s) => setSettings(s)).catch(() => {}); }, []);
  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.date || !form.slot) return;
    if (form.pincode && settings?.serviceable_pins?.length && !settings.serviceable_pins.includes(form.pincode)) {
      alert('Delivery not available for this PIN code.');
      return;
    }
    setSubmitting(true);
    try {
      const newOrder = await createOrder({
        delivery_date: form.date,
        time_slot: form.slot,
        idempotency_key: crypto.randomUUID(),
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          variants: item.variants || [],
          addons: item.addons || [],
          is_custom: item.isCustom || false,
          customization: item.customization || null,
        })),
        subtotal: cartTotal,
        delivery_fee: deliveryFee,
        grand_total: grandTotal,
        customer_name: form.name,
        customer_phone: form.phone,
        customer_email: form.email,
        address: form.address,
        city: form.city,
        pincode: form.pincode,
        notes: form.notes,
      });
      setOrderDetails({ ...newOrder, whatsapp: settings?.whatsapp || settings?.phone });
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      alert('Order failed: ' + (err?.message || 'unknown error'));
    } finally {
      setSubmitting(false);
    }
  };

  if (orderPlaced && orderDetails) {
    return (
      <div className="pt-32 pb-24 px-6">
        <div className="max-w-lg mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-12 h-12 text-green-600" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl text-slate-900 mb-4"
          >
            Order Placed!
          </motion.h1>
          <p className="text-slate-600 mb-2">Order ID: <span className="font-semibold">{orderDetails.reference || orderDetails.id}</span></p>
          <p className="text-slate-600 mb-6">
            Your cake will be delivered on <span className="font-semibold">{orderDetails.deliveryDate}</span> between{' '}
            <span className="font-semibold">{orderDetails.timeSlot}</span>
          </p>
          <p className="text-sm text-slate-500 mb-4">Status: Pending Confirmation — we'll confirm via WhatsApp.</p>
          <div className="bg-white rounded-2xl p-6 shadow-sm text-left mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-slate-600">Subtotal</span>
              <span>₹{orderDetails.subtotal}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-slate-600">Delivery Fee</span>
              <span>{orderDetails.deliveryFee === 0 ? 'FREE' : `₹${orderDetails.deliveryFee}`}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-brand-600">₹{orderDetails.grandTotal}</span>
            </div>
          </div>
          <div className="bg-brand-50 rounded-xl p-4 text-left text-sm text-slate-600 mb-6">
            <p className="font-semibold text-slate-900 mb-1">Delivering to</p>
            <p>{orderDetails.customer.name}</p>
            <p>{orderDetails.customer.address}, {orderDetails.customer.city} - {orderDetails.customer.pincode}</p>
            <p>Phone: {orderDetails.customer.phone}</p>
          </div>
          <a
            href={`https://wa.me/${orderDetails.whatsapp ? orderDetails.whatsapp.replace(/[^0-9]/g, '') : ''}?text=${encodeURIComponent('Hi! I just placed order ' + (orderDetails.reference || orderDetails.id) + ' for ₹' + orderDetails.grandTotal + '. Please confirm.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mb-3 px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition"
          >
            Confirm via WhatsApp
          </a>
          <br />
          <button
            onClick={() => {
              setOrderPlaced(false);
              setOrderDetails(null);
            }}
            className="px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6">
        <div className="max-w-lg mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-32 h-32 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-6"
          >
            <ShoppingBag className="w-16 h-16 text-brand-400" />
          </motion.div>
          <h1 className="font-display text-4xl text-slate-900 mb-4">Your Cart is Empty</h1>
          <p className="text-slate-600 mb-8">
            Add some delicious cakes to get started!
          </p>
          <a
            href="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">
            Your <span className="text-brand-600">Cart</span>
          </h1>
          <p className="text-slate-600">
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="bg-white rounded-2xl p-4 shadow-sm flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-slate-900">
                          {item.isCustom && <Cake className="w-4 h-4 inline text-brand-500 mr-1" />}
                          {item.name}
                        </h3>
                        {(item.variants || []).length > 0 || (item.addons || []).length > 0 && (
                          <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-1">
                            {(item.variants || []).map((v) => <span key={v.id} className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded text-[10px]">{v.label}</span>)}
                            {(item.addons || []).map((a) => <span key={a.id} className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-[10px]">{a.label}</span>)}
                          </div>
                        )}
                        {item.isCustom && item.customization && (
                          <div className="text-sm text-slate-500 mt-1">
                            <p>Size: {item.customization.size}</p>
                            <p>Flavor: {item.customization.flavor}</p>
                            <p>Frosting: {item.customization.frosting}</p>
                            {item.customization.decorations && (
                              <p>Decor: {item.customization.decorations}</p>
                            )}
                            {item.customization.message && item.customization.message !== 'No message' && (
                              <p>Message: "{item.customization.message}"</p>
                            )}
                          </div>
                        )}
                        <p className="text-brand-600 font-semibold mt-1">₹{item.price}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 hover:text-red-500 transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-slate-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.variants || [], item.addons || [])}
                          className="p-1.5 hover:bg-slate-100"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.variants || [], item.addons || [])}
                          className="p-1.5 hover:bg-slate-100"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-slate-600">
                        Total: ₹{((Number(item.price) || 0) + (item.variants || []).reduce((s, v) => s + Number(v.price_delta || 0), 0) + (item.addons || []).reduce((s, a) => s + Number(a.price_delta || 0), 0)) * item.quantity}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <button
              onClick={clearCart}
              className="text-slate-500 hover:text-red-500 text-sm flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" />
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-28">
              <h2 className="font-display text-2xl mb-4">Order Summary</h2>

              {showCheckout ? (
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleInput}
                      required
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleInput}
                        required
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                        placeholder="9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleInput}
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Delivery Address *</label>
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={handleInput}
                      required
                      rows="2"
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="House no, street, area"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleInput}
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                        placeholder="Mumbai"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">PIN Code</label>
                      <input
                        type="text"
                        name="pincode"
                        value={form.pincode}
                        onChange={handleInput}
                        maxLength={6}
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                        placeholder="400001"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Delivery Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleInput}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Time Slot *</label>
                      <select
                        name="slot"
                        value={form.slot}
                        onChange={handleInput}
                        required
                        className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none bg-white"
                      >
                        <option value="">Select slot</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Order Notes</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleInput}
                      rows="2"
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="Any special instructions..."
                    />
                  </div>

                  <div className="border-t border-slate-200 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Subtotal</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Delivery</span>
                      <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-slate-200">
                      <span>Total</span>
                      <span className="text-brand-600">₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Lock className="w-4 h-4" />
                    {submitting ? 'Placing...' : 'Place Order'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
                  >
                    Back to Cart
                  </button>
                </form>
              ) : (
                <>
                  <div className="space-y-3 mb-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-slate-600">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-200 pt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Subtotal</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Delivery</span>
                      <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-slate-200">
                      <span>Total</span>
                      <span className="text-brand-600">₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowCheckout(true)}
                    className="w-full px-4 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 mt-4"
                  >
                    Proceed to Checkout
                  </button>

                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-brand-500" />
                      Free delivery on orders above ₹{settings?.min_order_amount || 1000}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brand-500" />
                      Delivery within 24-48 hours
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-500" />
                      Delivering across Mumbai
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}