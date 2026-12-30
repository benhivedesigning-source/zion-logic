import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const Team: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const imgPanY = useDepthTransform(smoothProgress, [-16, 16], prefersReducedMotion);
  const evenCardY = useDepthTransform(smoothProgress, [18, -18], prefersReducedMotion);
  const oddCardY = useDepthTransform(smoothProgress, [38, -32], prefersReducedMotion);

  return (
    <section
      ref={ref}
      id="team"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0E2240] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Experience and principles that turn complexity into direction
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Leadership
          </h2>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* 4-Column Portrait Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {LEADERSHIP_TEAM.map((member, index) => (
            <motion.div
              key={member.name}
              style={{ y: index % 2 === 1 ? oddCardY : evenCardY }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white dark:bg-[#112847] rounded-3xl p-5 border border-slate-200/80 dark:border-slate-700/60 shadow-lg shadow-slate-900/5 hover:border-[#1D54A6]/50 transition-colors duration-300 text-center group flex flex-col justify-between will-change-transform"
            >
              <div className="space-y-5">
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-[#1B314E] border border-slate-200/70 dark:border-slate-700/60 shadow-md relative">
                  <motion.div
                    style={{ y: imgPanY }}
                    className="w-full h-[116%] -mt-[8%] will-change-transform"
                  >
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </motion.div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#1D54A6] dark:text-sky-300 font-semibold">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-3">
                {[Twitter, Facebook, Linkedin, Instagram].map((Icon, idx) => (
                  <Link
                    key={idx}
                    to="/company/leadership"
                    aria-label="View Leadership"
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-[#17365E] text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-[#1D54A6] hover:text-white transition-all shadow-sm"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/company/leadership"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1D54A6] dark:text-sky-300 hover:gap-3 transition-all"
          >
            <span>Explore Zion Logic Leadership</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
