import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cloud, Database, Globe, Layers, Shield, Terminal } from 'lucide-react';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

export const PartnerMarquee: React.FC = () => {
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const trackShiftX = useDepthTransform(smoothProgress, [48, -48], prefersReducedMotion);

  const partners = [
    { name: 'Amazon Web Services (AWS)', icon: Cloud },
    { name: 'Microsoft Azure', icon: Globe },
    { name: 'Google Cloud Platform (GCP)', icon: Layers },
    { name: 'Snowflake Data Cloud', icon: Database },
    { name: 'Kubernetes', icon: Shield },
    { name: 'Terraform', icon: Terminal },
  ];

  return (
    <section
      ref={ref}
      className="py-16 bg-[#F4F7FB] dark:bg-[#0B1D36] border-y border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <Link
          to="/company/partners"
          className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-300 font-bold hover:text-[#1D54A6] dark:hover:text-sky-300 transition-colors"
        >
          Strategic Ecosystem Partners & Verified Architectures
        </Link>
      </div>

      <div className="flex overflow-hidden relative w-full group">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F4F7FB] dark:from-[#0B1D36] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F4F7FB] dark:from-[#0B1D36] to-transparent z-10 pointer-events-none" />

        <motion.div style={{ x: trackShiftX }} className="will-change-transform">
          <div className="flex animate-marquee whitespace-nowrap gap-16 items-center py-2">
            {partners.concat(partners).map((partner, index) => {
              const Icon = partner.icon;
              return (
                <Link
                  key={index}
                  to="/company/partners"
                  className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-mono text-sm tracking-wider uppercase font-extrabold shadow-sm hover:text-[#1D54A6] dark:hover:text-sky-300 hover:scale-105 transition-all"
                >
                  <Icon className="w-5 h-5 text-[#1D54A6] dark:text-sky-300" />
                  <span>{partner.name}</span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
