import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

interface CtaBannerProps {
  onOpenQuote: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenQuote }) => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const glowY = useDepthTransform(smoothProgress, [-48, 48], prefersReducedMotion);
  const glowScale = useTransform(smoothProgress, [0, 0.5, 1], prefersReducedMotion ? [1, 1, 1] : [0.85, 1.18, 0.92]);
  const ringScale = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [1, 1] : [0.88, 1.24]);
  const ringRotate = useDepthTransform(smoothProgress, [-20, 28], prefersReducedMotion);
  const contentY = useDepthTransform(smoothProgress, [24, -24], prefersReducedMotion);

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden bg-gradient-to-r from-[#0B1D36] via-[#122C4F] to-[#0B1D36] text-white text-center"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: glowY, scale: glowScale }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_50%,rgba(56,189,248,0.22)_0%,transparent_70%)] pointer-events-none will-change-transform"
      />
      {/* Concentric subtle architectural rings */}
      <motion.div
        aria-hidden="true"
        style={{ scale: ringScale, rotate: ringRotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-sky-400/15 pointer-events-none will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{ scale: ringScale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-dashed border-sky-300/10 pointer-events-none will-change-transform"
      />

      <motion.div
        style={{ y: contentY }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 will-change-transform"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ready to Accelerate</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
          Let's Discuss Your Projects
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Connect cloud, data, and AI to move your enterprise forward. Share your architecture goals with Zion Logic Global Systems and our engineering leaders will respond promptly.
        </p>

        <div>
          <button
            onClick={onOpenQuote}
            className="px-8 py-4 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] transition-all duration-300 shadow-xl shadow-slate-950/30 inline-flex items-center gap-2 group hover:scale-105"
          >
            <span>Talk to an expert</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
