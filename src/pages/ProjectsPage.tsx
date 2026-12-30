import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight, GraduationCap } from 'lucide-react';
import { HOPCRED_PROJECT } from '../data/hopcredProject';

interface ProjectsPageProps {
  onOpenQuote?: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenQuote }) => {
  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1D54A6] dark:text-sky-300 font-bold">Projects</span>
        </nav>

        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-bold">
            Project Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured Enterprise Projects
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Explore independent platform engagements and domain-specific applications documented directly from live reference deployments.
          </p>
        </div>

        {/* Independent HopCred Project Listing Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-[#112847] rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-xl grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[380px] bg-[#0B1D36] overflow-hidden group">
            <img
              src={HOPCRED_PROJECT.heroImage}
              alt={`${HOPCRED_PROJECT.name} — sunlit university campus archway`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061121]/80 via-[#061121]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-200 font-bold">
                <GraduationCap className="w-4 h-4" />
                <span>{HOPCRED_PROJECT.industry}</span>
              </div>
              <span className="text-xs font-mono text-white/85">
                {HOPCRED_PROJECT.tagline}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400 font-bold">
                {HOPCRED_PROJECT.category}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {HOPCRED_PROJECT.name}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#1D54A6] dark:text-sky-300">
                {HOPCRED_PROJECT.tagline}
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {HOPCRED_PROJECT.introduction}
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <dt className="font-mono uppercase tracking-wider text-slate-400">Industry</dt>
                  <dd className="font-bold text-slate-800 dark:text-slate-100 mt-1">{HOPCRED_PROJECT.industry}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-wider text-slate-400">Project Type</dt>
                  <dd className="font-bold text-slate-800 dark:text-slate-100 mt-1">{HOPCRED_PROJECT.category}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/#hopcred-project"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-xs shadow-lg transition-all"
              >
                <span>View Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={HOPCRED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#1D54A6] dark:hover:border-sky-400 font-bold text-xs transition-all"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Inquiry strip */}
        {onOpenQuote && (
          <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-3xl p-8 sm:p-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="text-xl sm:text-2xl font-extrabold">Planning a domain-specific platform engagement?</h3>
              <p className="text-slate-200 text-sm">
                Connect with our engineering team to scope architecture, workflows, and implementation timelines.
              </p>
            </div>
            <button
              onClick={onOpenQuote}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B1D36] hover:bg-sky-100 font-bold text-xs transition-colors"
            >
              <span>Let's talk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
