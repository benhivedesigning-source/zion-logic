import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const auraY = useDepthTransform(smoothProgress, [-48, 48], prefersReducedMotion);
  const centerCardY = useDepthTransform(smoothProgress, [42, -42], prefersReducedMotion);
  const outerCardY = useDepthTransform(smoothProgress, [16, -16], prefersReducedMotion);

  const testimonials = [
    {
      quote: "Zion Logic Global Systems modernized our multi-cloud estate with zero unplanned outages. Their landing zones, FinOps governance, and 24/7 SRE coverage cut operational overhead dramatically.",
      name: "Enterprise CFO",
      role: "Financial Services",
      initials: "FS",
      gradient: "from-[#123363] to-[#2563EB]",
    },
    {
      quote: "Deploying Smart Agent & Voice AI transformed our service desk velocity. Our teams now focus on complex escalations while routine scheduling and triage resolve instantly 24/7.",
      name: "VP of Operations",
      role: "Healthcare Network",
      initials: "HC",
      gradient: "from-[#164178] to-[#3B76B8]",
    },
    {
      quote: "With Revcognix Retail Intelligence, we unified store inventory telemetry and reduced recurring stock-outs by 22% across our highest-velocity regional locations.",
      name: "Director of Retail Ops",
      role: "Retail & E-commerce",
      initials: "RE",
      gradient: "from-[#0E2B52] to-[#1D54A6]",
    },
  ];

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-24 relative overflow-hidden bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: auraY }}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(56,189,248,0.1),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgba(56,189,248,0.14),transparent_72%)] will-change-transform"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            Proven Outcomes Across 600+ Global Clients
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Client Outcomes
          </h2>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              style={{ y: index === 1 ? centerCardY : outerCardY }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveIndex(index)}
              className={`bg-white dark:bg-[#112847] rounded-3xl p-8 border shadow-lg shadow-slate-900/5 hover:border-[#1D54A6]/50 transition-colors duration-300 flex flex-col justify-between group cursor-pointer will-change-transform ${
                activeIndex === index
                  ? 'border-[#1D54A6]/60 dark:border-sky-400/50'
                  : 'border-slate-200/80 dark:border-slate-700/60'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-200 dark:text-slate-700 group-hover:text-[#1D54A6]/40 transition-colors" />
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-sm">{item.name} — <span className="text-slate-500 dark:text-slate-300 font-normal">{item.role}</span></h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'w-8 bg-[#1D54A6] dark:bg-sky-400' : 'w-2.5 bg-slate-300 dark:bg-slate-700'
              }`}
              aria-label={`Highlight outcome ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
