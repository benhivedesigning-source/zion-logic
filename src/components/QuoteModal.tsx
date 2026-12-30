import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, CheckCircle2, User, Mail, Phone, Building } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Cloud & Infrastructure',
    budget: '$25,000 - $50,000',
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white dark:bg-[#0B1D36] rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 ? (
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center">
                <BrandLogo variant="auto" heightClass="h-5" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Talk to an expert</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Share your cloud, AI, data, or engineering requirements and our solutions architects will follow up.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300" /> Full Name*
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#1D54A6]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300" /> Work Email*
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="s.jenkins@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#1D54A6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300" /> Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#1D54A6]"
                  >
                    <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                    <option value="IT Managed Services">IT Managed Services</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Database Solutions">Database Solutions</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Staff Augmentation">Staff Augmentation</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#1D54A6] dark:text-sky-300" /> Scope
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#1D54A6]"
                  >
                    <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                    <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                    <option value="$100,000+">$100,000+</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-sm shadow-lg shadow-slate-950/15 flex items-center justify-center gap-2 transition-all mt-4"
              >
                {loading ? (
                  <span>Generating Proposal...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-sky-200" />
                    Submit Quote Request
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Quote Request Received!</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xs mx-auto">
                Thank you, <span className="text-[#1D54A6] dark:text-sky-300 font-semibold">{formData.name}</span>. We have dispatched your project details to our technical estimators and will email you at <span className="text-[#1D54A6] dark:text-sky-300 font-semibold">{formData.email}</span> within 2 hours.
              </p>
            </div>
            <button
              onClick={() => {
                setStep(1);
                onClose();
              }}
              className="px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold hover:border-[#1D54A6] transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
