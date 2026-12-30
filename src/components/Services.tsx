import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cloud, ShieldCheck, Bot, Database, Code2, Users, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

interface ServicesProps {
  onOpenQuote?: () => void;
}

const iconMap = { Cloud, ShieldCheck, Bot, Database, Code2, Users };

export const Services: React.FC<ServicesProps> = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax(['start end', 'end start']);
  const stageScale = useTransform(
    smoothProgress,
    [0, 0.35, 0.75, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.955, 1, 1, 0.965]
  );
  const sheenY = useDepthTransform(smoothProgress, [-48, 72], prefersReducedMotion);
  const sheenScale = useTransform(smoothProgress, [0, 0.5, 1], prefersReducedMotion ? [1, 1, 1] : [0.9, 1.18, 0.95]);
  const centerColY = useDepthTransform(smoothProgress, [38, -38], prefersReducedMotion);
  const sideColY = useDepthTransform(smoothProgress, [18, -18], prefersReducedMotion);

  return (
    <section
      ref={ref}
      id="services"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative bg-[#EEF1F5] dark:bg-[#071324] transition-colors duration-300 overflow-x-clip"
    >
      {/* Rounded dark obsidian-navy architectural stage echoing reference frames 00:05-00:07 */}
      <motion.div
        style={{ scale: stageScale }}
        className="max-w-7xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] bg-[#0B111E] dark:bg-[#0B1930] border border-white/[0.08] px-6 sm:px-10 lg:px-14 py-16 sm:py-20 relative overflow-hidden shadow-[0_32px_90px_-24px_rgba(6,19,38,0.55)] will-change-transform"
      >
        {/* Subtle top cyan radial sheen drifting with scroll */}
        <motion.div
          style={{ y: sheenY, scale: sheenScale }}
          className="absolute inset-x-0 -top-24 h-80 bg-[radial-gradient(ellipse_55%_65%_at_50%_0%,rgba(56,189,248,0.22),transparent_70%)] pointer-events-none will-change-transform"
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Section Header with animated left-to-right highlight sweep */}
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-sky-400 font-semibold block">
              OUR CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.03em] leading-[1.12] text-balance">
              Capabilities for a{' '}
              <span className="relative isolate inline-block px-3 py-0.5 whitespace-nowrap sm:whitespace-normal">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#38BDF8] rounded-xl origin-left z-0"
                />
                <motion.span
                  initial={{ color: '#FFFFFF' }}
                  whileInView={{ color: '#061326' }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
                  className="relative z-10"
                >
                  more resilient tomorrow.
                </motion.span>
              </span>
            </h2>
          </div>

          {/* 3x2 Dark Rounded Grid with staggered vertical rise animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SERVICES_DATA.map((item, index) => {
              const Icon = iconMap[item.icon];
              const isCenterColumn = index % 3 === 1;
              return (
                <motion.div
                  key={item.slug}
                  style={{ y: isCenterColumn ? centerColY : sideColY }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#151D2C] dark:bg-[#112442] rounded-3xl p-7 sm:p-8 border border-white/[0.08] hover:border-sky-400/50 transition-colors duration-300 group flex flex-col justify-between min-h-[280px] will-change-transform"
                >
                  <div className="space-y-8">
                    {/* Circular line-icon badge matching reference */}
                    <div className="w-12 h-12 rounded-full bg-white/[0.07] border border-white/10 flex items-center justify-center text-sky-300 group-hover:bg-[#38BDF8] group-hover:text-[#061326] group-hover:border-[#38BDF8] transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed font-normal">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-8 border-t border-white/[0.08]">
                    <Link
                      to={`/services/${item.slug}`}
                      className="text-xs font-mono uppercase tracking-wider text-sky-300 font-bold inline-flex items-center gap-1.5 group/btn hover:text-white transition-colors"
                    >
                      <span>View capabilities</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-[#38BDF8] border border-white/15 hover:border-[#38BDF8] text-xs font-bold text-white hover:text-[#061326] transition-all duration-300"
            >
              <span>View All Services Overview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
