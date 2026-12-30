import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, CheckCircle2, Calendar, Clock, User, Mail } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    date: '2027-01-10',
    time: '14:00 EST',
    topic: 'Cloud Architecture & DevOps',
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg technoit-card rounded-3xl p-8 shadow-2xl overflow-hidden bg-white"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0B69FF] text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Strategy Session</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Book a Technical Consultation</h3>
              <p className="text-slate-600 text-sm">
                Schedule a 30-minute discovery call with our principal systems architects.
              </p>
            </div>

            <form onSubmit={handleBook} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#0B69FF]" /> Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#0B69FF]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#0B69FF]" /> Work Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="s.jenkins@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#0B69FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0B69FF]" /> Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#0B69FF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0B69FF]" /> Time Slot
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-[#0B69FF]"
                  >
                    <option value="10:00 EST">10:00 AM EST</option>
                    <option value="14:00 EST">02:00 PM EST</option>
                    <option value="16:30 EST">04:30 PM EST</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-[#0B69FF] hover:bg-[#0052CC] text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all mt-4"
              >
                {loading ? (
                  <span>Reserving Session...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-cyan-200" />
                    Confirm Consultation Booking
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">Consultation Confirmed!</h3>
              <p className="text-slate-600 text-sm max-w-xs mx-auto">
                We’ve sent a calendar invitation and secure video link to <span className="text-[#0B69FF] font-semibold">{formData.email}</span> for <span className="text-[#0B69FF] font-semibold">{formData.date} at {formData.time}</span>.
              </p>
            </div>
            <button
              onClick={() => {
                setStep(1);
                onClose();
              }}
              className="px-6 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold hover:border-[#0B69FF] transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
