import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenConsultation }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        className="relative w-full max-w-2xl technoit-card rounded-3xl p-8 shadow-2xl overflow-hidden bg-white max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#0B69FF] uppercase tracking-widest font-bold">
              {project.category} // Case Study
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {project.title}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-3xl font-extrabold font-mono text-slate-900 tabular-nums">
                {project.metric}
              </div>
              <div className="text-xs text-slate-500 mt-1 font-bold">
                {project.metricLabel}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
              <div className="text-xs font-mono text-[#0B69FF] uppercase tracking-widest font-bold">Architecture Status</div>
              <div className="text-emerald-600 text-sm font-bold mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Production Verified
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-slate-900 font-bold text-sm">Executive Summary</h4>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {project.description} Zion Logic deployed a dedicated cross-functional squad of senior architects to rebuild the client’s core infrastructure with zero downtime, robust automated test suites, and strict compliance guarantees.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-slate-900 font-bold text-sm">Technologies Deployed</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0B69FF] text-xs font-mono font-bold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-semibold">
              Want similar results for your enterprise?
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0B69FF] hover:bg-[#0052CC] text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              <span>Discuss Similar Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
