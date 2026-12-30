import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { HOPCRED_PROJECT } from '../data/hopcredProject';

interface HopCredShowcaseProps {
  onOpenQuote?: () => void;
}

export const HopCredShowcase: React.FC<HopCredShowcaseProps> = () => {
  return (
    <section
      id="hopcred-project"
      aria-label="HopCred Project Spotlight"
      className="py-16 sm:py-24 scroll-mt-20 bg-white dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400 font-bold block">
            Featured Project
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-[-0.025em] leading-tight">
            Project Spotlight
          </h2>
        </div>

        {/* Split Project Spotlight Card */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="bg-white dark:bg-[#112847] rounded-[1.75rem] overflow-hidden border border-slate-200/70 dark:border-slate-700/60 shadow-[0_18px_48px_-16px_rgba(11,29,54,0.2)] grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Image Panel */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] bg-[#0B1D36] overflow-hidden">
            <img
              src={HOPCRED_PROJECT.heroImage}
              alt="Student walking through a sunlit university campus archway"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061121]/80 via-[#061121]/15 to-transparent" />

            {/* Bottom-left Emblem & Tagline */}
            <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white shadow-md flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="w-7 h-7"
                  aria-hidden="true"
                >
                  <path
                    d="M18 5L4 11.5L18 18L32 11.5L18 5Z"
                    fill="#0B1D36"
                  />
                  <path
                    d="M9.5 16.5V29.5H14V23H22V29.5H26.5V16.5L18 20.4L9.5 16.5Z"
                    fill="#0B1D36"
                  />
                  <path
                    d="M27.5 14V21.5"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 23H22V20L18 21.8L14 20V23Z"
                    fill="#38BDF8"
                  />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-slate-200 font-bold">
                  {HOPCRED_PROJECT.industry}
                </div>
                <div className="text-xs sm:text-[13px] font-bold text-white mt-0.5">
                  {HOPCRED_PROJECT.tagline}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="lg:col-span-7 p-8 sm:p-11 lg:p-14 flex flex-col justify-center items-start gap-5 bg-white dark:bg-[#112847]">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#1D54A6] dark:text-sky-300 font-bold">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>{HOPCRED_PROJECT.category}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0B1D36] dark:text-white tracking-tight">
                {HOPCRED_PROJECT.name}
              </h3>

              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                HopCred helps students turn prior coursework into clear, transferable credit pathways with AI-assisted guidance and human review. Designed for students, admissions, registrars, and advisors.
              </p>
            </div>

            <a
              href={HOPCRED_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-md shadow-blue-600/20 transition-colors mt-1"
            >
              <span>Visit Live Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
