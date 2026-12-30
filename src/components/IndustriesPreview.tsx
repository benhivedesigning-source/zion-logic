import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
} from 'lucide-react';
import { INDUSTRIES_DATA, IndustryItem } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

const iconMap: Record<IndustryItem['icon'], React.ElementType> = {
  Building2,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
};

export const IndustriesPreview: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const auraY = useDepthTransform(smoothProgress, [-50, 50], prefersReducedMotion);
  const headerY = useDepthTransform(smoothProgress, [22, -22], prefersReducedMotion);
  const colCenterY = useDepthTransform(smoothProgress, [34, -34], prefersReducedMotion);
  const colOuterY = useDepthTransform(smoothProgress, [14, -14], prefersReducedMotion);

  return (
    <section
      ref={ref}
      id="industries"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0E2240] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: auraY }}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(56,189,248,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(56,189,248,0.12),transparent_72%)] will-change-transform"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          style={{ y: headerY }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3 will-change-transform"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Industries We Serve
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Built for your world.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Domain-specific cloud, data, and AI capabilities engineered for the regulatory, operational, and scale demands of your sector.
          </p>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </motion.div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Building2;
            const isLastOdd = index === INDUSTRIES_DATA.length - 1 && INDUSTRIES_DATA.length % 3 === 1;
            const isCenterCol = !isLastOdd && index % 3 === 1;
            return (
              <motion.div
                key={industry.slug}
                style={isLastOdd ? undefined : { y: isCenterCol ? colCenterY : colOuterY }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`${isLastOdd ? 'md:col-span-2 lg:col-span-3' : ''} will-change-transform`}
              >
                <Link
                  to={`/industries/${industry.slug}`}
                  className="h-full bg-[#F4F7FB] dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg shadow-slate-900/5 hover:border-[#1D54A6]/50 transition-colors duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#1D54A6] dark:text-sky-300 group-hover:bg-[#1D54A6] group-hover:text-white transition-colors shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#1D54A6] dark:text-sky-300">
                        {industry.stats[0]?.value}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                        {industry.name}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        {industry.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                    <span>Explore {industry.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1D54A6] hover:bg-[#164178] text-white text-sm font-bold shadow-lg shadow-slate-950/15 transition-all"
          >
            <span>View All Industries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
