import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenQuote: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenQuote }) => {
  const plans = [
    {
      name: 'Basic',
      price: '25',
      badge: 'Starter',
      popular: false,
    },
    {
      name: 'Standard',
      price: '50',
      badge: 'Most Popular',
      popular: true,
    },
    {
      name: 'Premium',
      price: '100',
      badge: 'Enterprise',
      popular: false,
    },
  ];

  const features = [
    'Unlimited GB Space',
    '30 Domain Names',
    'Free SSL',
    'Daily Backup',
    'Free Templates',
    'Free Email',
    '10 Databases',
    'Unlimited Email Address',
    'Live Support',
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-white dark:bg-[#0E2240] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Lorem ipsum dolor sit amet
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Pricing Plans
          </h2>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative bg-white dark:bg-[#112847] rounded-3xl p-8 border shadow-xl transition-all duration-300 group flex flex-col justify-between ${
                plan.popular
                  ? 'border-[#1D54A6] dark:border-sky-400 ring-4 ring-blue-500/10 shadow-2xl scale-105 z-10'
                  : 'border-slate-200/80 dark:border-slate-700/60 hover:-translate-y-2 hover:border-[#1D54A6]/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] text-white text-xs font-mono uppercase tracking-wider font-bold shadow-md">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6 text-center">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{plan.name}</h3>
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-4xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300">${plan.price}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-300 font-medium">/ month</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-left pt-4 border-t border-slate-100 dark:border-slate-800">
                  {features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-[#17365E] text-[#1D54A6] dark:text-sky-300 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={onOpenQuote}
                  className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white'
                      : 'bg-slate-100 dark:bg-[#17365E] hover:bg-[#1D54A6] hover:text-white text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Order Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
