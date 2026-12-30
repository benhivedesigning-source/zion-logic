import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/cloudrData';
import { useSectionParallax, useDepthTransform } from './ParallaxPrimitives';

interface PortfolioProps {
  onOpenQuote?: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = () => {
  const [filter, setFilter] = useState('All');
  const { ref, smoothProgress, prefersReducedMotion } = useSectionParallax();
  const auraY = useDepthTransform(smoothProgress, [-60, 60], prefersReducedMotion);
  const imgPanY = useDepthTransform(smoothProgress, [-24, 24], prefersReducedMotion);
  const centerColY = useDepthTransform(smoothProgress, [28, -28], prefersReducedMotion);
  const outerColY = useDepthTransform(smoothProgress, [10, -10], prefersReducedMotion);

  const categories = ['All', 'AI & Agents', 'Data', 'Products'];

  const filteredProducts =
    filter === 'All'
      ? PRODUCTS_DATA
      : PRODUCTS_DATA.filter((p) => p.category === filter);

  return (
    <section
      ref={ref}
      id="portfolio"
      className="py-24 relative overflow-hidden bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300"
    >
      {/* Drifting ambient architectural glow */}
      <motion.div
        aria-hidden="true"
        style={{ y: auraY }}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_45%_at_25%_35%,rgba(29,84,166,0.08),transparent_70%),radial-gradient(ellipse_50%_45%_at_78%_70%,rgba(56,189,248,0.1),transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_45%_at_25%_35%,rgba(56,189,248,0.12),transparent_70%),radial-gradient(ellipse_50%_45%_at_78%_70%,rgba(29,84,166,0.22),transparent_70%)] will-change-transform"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
            ZION LOGIC PRODUCTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1D54A6] dark:text-sky-300 tracking-tight">
            Intelligence, put to work.
          </h2>
          <div className="w-16 h-1 bg-[#1D54A6] dark:bg-sky-400 mx-auto rounded-full mt-2" />
        </div>

        {/* Filter Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                filter === cat
                  ? 'text-white shadow-md shadow-slate-950/15'
                  : 'text-slate-600 dark:text-slate-300 bg-white dark:bg-[#112847] border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {filter === cat && (
                <motion.div
                  layoutId="portfolioActiveTab"
                  className="absolute inset-0 bg-gradient-to-r from-[#18458B] to-[#2563EB] rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* 3x2 Grid keeping all 6 real generated images */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.slug}
                layout
                style={{ y: index % 3 === 1 ? centerColY : outerColY }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="will-change-transform"
              >
                <Link
                  to={`/products/${product.slug}`}
                  className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer aspect-[4/3] flex flex-col justify-end p-6 sm:p-7 border border-slate-200/80 dark:border-slate-700/60 bg-[#0B1D36]"
                >
                  <motion.div
                    style={{ y: imgPanY }}
                    className="absolute -inset-y-7 inset-x-0 will-change-transform"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </motion.div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061121]/95 via-[#071426]/50 to-transparent group-hover:from-[#061121]/90 transition-colors" />

                  <div className="relative z-10 space-y-2 transform group-hover:-translate-y-1.5 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-mono font-bold border border-white/15">
                        {product.category}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#1D54A6] transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-200 line-clamp-2">
                      {product.shortDesc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white dark:bg-[#112847] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:bg-[#1D54A6] hover:text-white transition-all shadow-sm"
          >
            <span>View All Products Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
