import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { CLOUDR_CONTACT } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const Contact: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const detailsY = useDepthTransform(smoothProgress, [24, -24], prefersReducedMotion);
  const formY = useDepthTransform(smoothProgress, [48, -32], prefersReducedMotion);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0E2240] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Let's build what's next together
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details */}
          <motion.div
            style={{ y: detailsY }}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8 will-change-transform"
          >
            <div className="bg-[#F4F7FB] dark:bg-[#112847] rounded-3xl p-8 border border-slate-200 dark:border-slate-700/60 space-y-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#1D54A6] dark:text-sky-300 shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-300 font-bold">Global Delivery</h4>
                  <p className="text-slate-900 dark:text-white font-bold text-base mt-0.5">{CLOUDR_CONTACT.legalName}</p>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">24/7 Cloud, AI & Managed Operations</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#1D54A6] dark:text-sky-300 shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-300 font-bold">Phone</h4>
                  <a href={`tel:${CLOUDR_CONTACT.phone}`} className="text-slate-900 dark:text-white font-bold text-base mt-0.5 block hover:text-[#1D54A6] dark:hover:text-sky-300 transition-colors">
                    {CLOUDR_CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#1D54A6] dark:text-sky-300 shrink-0 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-300 font-bold">Email</h4>
                  <a href={`mailto:${CLOUDR_CONTACT.email}`} className="text-slate-900 dark:text-white font-bold text-base mt-0.5 block break-all hover:text-[#1D54A6] dark:hover:text-sky-300 transition-colors">
                    {CLOUDR_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            style={{ y: formY }}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 will-change-transform"
          >
            <div className="bg-[#F4F7FB] dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-slate-700/60 shadow-lg">
              {submitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-xl">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto">
                      Thank you, <span className="text-[#1D54A6] dark:text-sky-300 font-semibold">{formData.name}</span>. Our team at {CLOUDR_CONTACT.company} will get back to you promptly.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-3 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-[#1D54A6] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-sm font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold">
                        Name*
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#1D54A6] transition-colors shadow-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold">
                        Email*
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#1D54A6] transition-colors shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Cloud, AI, Data, or Managed Services"
                      className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#1D54A6] transition-colors shadow-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold">
                      Write Your Message*
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your transformation goals or technical requirements..."
                      className="w-full px-4 py-3.5 rounded-2xl bg-white dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#1D54A6] transition-colors resize-none shadow-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-8 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] transition-all duration-300 shadow-lg shadow-slate-950/15 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
