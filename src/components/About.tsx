import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Globe2, Award } from 'lucide-react';

export const About: React.FC = () => {
  const stats = [
    { value: '250+', label: 'Enterprise Projects Delivered', icon: Award, color: 'text-[#0B69FF]' },
    { value: '99.9%', label: 'Infrastructure Uptime SLA', icon: ShieldCheck, color: 'text-emerald-600' },
    { value: '60+', label: 'Senior Engineers & Architects', icon: Users, color: 'text-purple-600' },
    { value: '24/7', label: 'Dedicated Global Support', icon: Globe2, color: 'text-cyan-600' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B69FF] text-xs font-mono uppercase tracking-widest font-bold">
              Engineering Culture
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Built by engineers, <span className="text-gradient-technoit">scaled for global leaders.</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Zion Logic was founded on a singular premise: that enterprise technology should be lightning-fast, impeccably secure, and architected for exponential growth. We combine elite engineering talent with autonomous AI workflows to deliver software that redefines industries.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[#0B69FF] shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm">Rigorous Technical Standards</h4>
                  <p className="text-slate-500 text-xs mt-0.5">Zero technical debt policy with 100% automated test coverage across all repositories.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold text-sm">Global Distributed Delivery</h4>
                  <p className="text-slate-500 text-xs mt-0.5">Seamless asynchronous engineering sprints across North America, Europe, and Asia.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="technoit-card rounded-3xl p-6 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B69FF]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                      Verified Metric
                    </span>
                  </div>

                  <div className={`text-3xl sm:text-4xl font-extrabold font-mono ${stat.color} mb-1 tabular-nums`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
