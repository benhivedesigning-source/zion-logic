import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { OPERATING_PILLARS } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const HowWeWork: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const trackScaleX = useDepthTransform(smoothProgress, [0, 1], prefersReducedMotion, [0.15, 0.72]);
  const step0Y = useDepthTransform(smoothProgress, [26, -16], prefersReducedMotion);
  const step1Y = useDepthTransform(smoothProgress, [50, -32], prefersReducedMotion);
  const step2Y = useDepthTransform(smoothProgress, [22, -14], prefersReducedMotion);
  const step3Y = useDepthTransform(smoothProgress, [46, -28], prefersReducedMotion);
  const stepOffsets = [step0Y, step1Y, step2Y, step3Y];

  return (
    <section
      ref={ref}
      id="how-we-work"
      className="py-24 relative overflow-hidden bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            A proven approach. Built around you.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Every engagement follows a disciplined engineering lifecycle designed to reduce delivery risk and accelerate measurable business outcomes.
          </p>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Scroll-linked horizontal phase line on desktop */}
        <div className="hidden lg:block relative mb-6 h-px bg-slate-300/70 dark:bg-slate-800 overflow-hidden rounded-full">
          <motion.div
            aria-hidden="true"
            style={{ scaleX: prefersReducedMotion ? 1 : trackScaleX }}
            className="absolute inset-0 origin-left bg-gradient-to-r from-[#1D54A6] via-[#38BDF8] to-[#22D3EE] will-change-transform"
          />
        </div>

        {/* 4-Step Grid with staggered vertical parallax */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {OPERATING_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.step}
              style={{ y: stepOffsets[index] ?? step0Y }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg shadow-slate-900/5 hover:border-[#1D54A6]/50 transition-colors duration-300 flex flex-col justify-between group will-change-transform"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#18458B] to-[#2563EB] text-white font-mono font-extrabold text-sm flex items-center justify-center shadow-md">
                  {pillar.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-400 font-bold">
                Phase {pillar.step} of 04
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/company/about"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1D54A6] dark:text-sky-300 hover:gap-3 transition-all"
          >
            <span>Learn more about our methodology</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
