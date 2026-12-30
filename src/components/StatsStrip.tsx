import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Award, Building2, ShieldCheck, Clock } from 'lucide-react';
import { COMPANY_STATS } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const StatsStrip: React.FC = () => {
  const icons = [Award, Building2, ShieldCheck, Clock];
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const bgY = useDepthTransform(smoothProgress, [-55, 55], prefersReducedMotion);
  const bgScale = useTransform(smoothProgress, [0, 0.5, 1], prefersReducedMotion ? [1, 1, 1] : [1.14, 1.04, 1.1]);
  const contentY = useDepthTransform(smoothProgress, [24, -24], prefersReducedMotion);

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden bg-gradient-to-r from-[#0B1D36] via-[#122C4F] to-[#0B1D36] text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
        className="absolute -inset-y-12 inset-x-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.2)_0%,transparent_65%)] pointer-events-none will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: bgY }}
        className="absolute -inset-y-16 inset-x-0 opacity-[0.08] bg-[radial-gradient(#7DD3FC_0.9px,transparent_0.9px)] bg-[size:26px_26px] pointer-events-none will-change-transform"
      />

      <motion.div
        style={{ y: contentY }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 will-change-transform"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {COMPANY_STATS.map((stat, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="space-y-4 group"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#163660] border border-sky-400/20 flex items-center justify-center text-sky-300 group-hover:scale-110 group-hover:bg-[#1D54A6] group-hover:text-white transition-all shadow-lg">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold font-mono text-white tabular-nums tracking-tight">
                  {stat.value}
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-sky-200">{stat.label}</h4>
                  <p className="text-xs text-slate-300 font-mono">{stat.subtext}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
