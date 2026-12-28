import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: MapPin, title: 'Address', value: '123 Bakery Lane, Andheri West, Mumbai, Maharashtra 400053' },
    { icon: Phone, title: 'Phone', value: '+91 90000 00000' },
    { icon: Mail, title: 'Email', value: 'hello@alisiahomesecret.com' },
    {
      icon: Clock,
      title: 'Opening Hours',
      value: 'Mon - Sat: 9:00 AM - 9:00 PM\nSunday: 10:00 AM - 6:00 PM',
    },
  ];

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
            Get in <span className="text-brand-600">Touch</span>
          </h1>
          <p className="text-slate-600 text-lg">
            Have a question or a special request? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-600 whitespace-pre-line">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-medium text-slate-900 mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 hover:bg-brand-200 transition"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-sm"
          >
            {submitted ? (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4"
                >
                  <Send className="w-10 h-10 text-green-600" />
                </motion.div>
                <h2 className="font-display text-3xl text-slate-900 mb-2">Message Sent!</h2>
                <p className="text-slate-600 mb-6">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none"
                      placeholder="How can we help?"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:border-brand-500 outline-none resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}

            <div className="mt-6 p-4 bg-brand-50 rounded-xl flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-brand-600 shrink-0" />
              <p className="text-sm text-slate-600">
                Need immediate help? Chat with us on WhatsApp — usually responds within minutes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}