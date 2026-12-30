import React from 'react';
import { motion } from 'framer-motion';
import { Award, Bot, Compass, Database, Clock, Headphones, Globe } from 'lucide-react';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const WhyChooseUs: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const auraY = useDepthTransform(smoothProgress, [-55, 55], prefersReducedMotion);
  const headerY = useDepthTransform(smoothProgress, [28, -28], prefersReducedMotion);
  const leftColY = useDepthTransform(smoothProgress, [46, -46], prefersReducedMotion);
  const rightColY = useDepthTransform(smoothProgress, [68, -68], prefersReducedMotion);
  const globeY = useDepthTransform(smoothProgress, [84, -84], prefersReducedMotion);
  const ringRotate = useDepthTransform(smoothProgress, [-28, 36], prefersReducedMotion);
  const globeScale = useDepthTransform(smoothProgress, [0.92, 1.06], prefersReducedMotion);
  const leftFeatures = [
    {
      title: '25+ Years Heritage',
      description: 'Over 25+ years of digital engineering excellence across global enterprise modernization programs.',
      icon: Award,
    },
    {
      title: 'Agentic AI Systems',
      description: 'Autonomous AI agents, machine learning pipelines, and voice automation built with strict governance.',
      icon: Bot,
    },
    {
      title: 'Engineering Approach',
      description: 'Proven Discover, Architect, Build, and Operate methodology aligned with measurable outcomes.',
      icon: Compass,
    },
  ];

  const rightFeatures = [
    {
      title: 'Data Intelligence',
      description: 'Unified lakehouse engineering, real-time analytics, and conversational BI grounded in governed data.',
      icon: Database,
    },
    {
      title: 'Resilient Delivery',
      description: 'Automated CI/CD, infrastructure-as-code, and zero-downtime migration patterns at enterprise scale.',
      icon: Clock,
    },
    {
      title: '24/7 Operations',
      description: 'Proactive SRE monitoring, incident triage, threat protection, and compliance readiness around the clock.',
      icon: Headphones,
    },
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0E2240] text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Subtle drifting architectural aura */}
      <motion.div
        aria-hidden="true"
        style={{ y: auraY }}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_52%_48%_at_50%_54%,rgba(56,189,248,0.14),transparent_72%)] dark:bg-[radial-gradient(ellipse_52%_48%_at_50%_54%,rgba(56,189,248,0.18),transparent_72%)] will-change-transform"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          style={{ y: headerY }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4 will-change-transform"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#1D54A6] dark:text-sky-400 font-semibold block">
            OUR APPROACH
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1D36] dark:text-white tracking-[-0.03em] leading-[1.15]">
            One partner.{' '}
            <span className="relative isolate inline-block px-2.5 py-0.5">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.68, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-[#38BDF8]/30 dark:bg-sky-400/25 rounded-xl origin-left z-0"
              />
              <span className="relative z-10 text-[#0B1D36] dark:text-sky-200">
                Every layer of transformation.
              </span>
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
            At Zion Logic Global Systems, we combine 25+ years of digital engineering excellence with modern cloud intelligence, agentic AI systems, and 24/7 managed operations to solve complex enterprise challenges at scale.
          </p>
        </motion.div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <motion.div
            style={{ y: leftColY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8 text-left lg:text-right will-change-transform"
          >
            {leftFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="space-y-2 group">
                  <div className="flex items-center lg:justify-end gap-3 text-[#0B1D36] dark:text-sky-300 font-bold text-lg">
                    <span>{item.title}</span>
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:bg-[#38BDF8] group-hover:border-[#38BDF8] group-hover:text-[#061326] transition-all shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>

          {/* Center Column: Floating Orbital Digital Globe */}
          <motion.div
            style={{ y: globeY, scale: globeScale }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center will-change-transform"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#1D54A6]/15 via-[#38BDF8]/10 to-slate-200/30 dark:from-[#1D54A6]/25 dark:to-[#0B1D36]/40 border border-slate-300/70 dark:border-sky-400/20 flex items-center justify-center shadow-xl group">
              <motion.div
                style={{ rotate: ringRotate }}
                className="absolute inset-4 rounded-full border border-dashed border-[#1D54A6]/40 dark:border-sky-400/35 will-change-transform"
              />
              <motion.div
                style={{ rotate: ringRotate }}
                className="absolute -inset-3 rounded-full border border-sky-400/25 pointer-events-none will-change-transform"
              />
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-[#0B1D36] via-[#1D54A6] to-[#38BDF8] flex items-center justify-center shadow-xl shadow-slate-900/20 text-white group-hover:scale-105 transition-transform">
                <Globe className="w-16 h-16" />
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            style={{ y: rightColY }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8 text-left will-change-transform"
          >
            {rightFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="space-y-2 group">
                  <div className="flex items-center gap-3 text-[#0B1D36] dark:text-sky-300 font-bold text-lg">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#17365E] border border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:bg-[#38BDF8] group-hover:border-[#38BDF8] group-hover:text-[#061326] transition-all shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span>{item.title}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
