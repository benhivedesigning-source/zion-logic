import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_STATS } from '../data/cloudrData';
import { BrandLogo } from './BrandLogo';
import heroOrbitalSphere from '../assets/images/hero_orbital_sphere.png';

interface HeroProps {
  onOpenQuote: () => void;
}

const CAPABILITY_LINKS = [
  { label: 'Cloud', index: '/01', to: '/services/cloud-infrastructure' },
  { label: 'Artificial Intelligence', index: '/02', to: '/services/artificial-intelligence' },
  { label: 'Data', index: '/03', to: '/products/data-intelligence' },
  { label: 'Engineering', index: '/04', to: '/services/software-development' },
];

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  // Multi-plane scroll choreography: background moves slowest, rails drift subtly outward,
  // monumental wordmark lifts while the central orbital sculpture rises, scales & softens.
  const bgLightY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 120]);
  const bgLightScale = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.18]);
  const dotGridY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 75]);

  const wordmarkY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -110]);
  const wordmarkOpacity = useTransform(smoothProgress, [0, 0.72], prefersReducedMotion ? [1, 1] : [1, 0.12]);
  const wordmarkScale = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 0.9]);

  const orbY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -230]);
  const orbScale = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [1, 1] : [1, 1.2]);
  const orbRotate = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 16]);
  const orbOpacity = useTransform(smoothProgress, [0, 0.88], prefersReducedMotion ? [1, 1] : [1, 0.22]);
  const orbBlur = useTransform(
    smoothProgress,
    [0.24, 0.95],
    prefersReducedMotion ? ['blur(0px)', 'blur(0px)'] : ['blur(0px)', 'blur(10px)']
  );

  const leftRailY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -68]);
  const leftRailX = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -28]);
  const rightRailY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -96]);
  const rightRailX = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 28]);
  const bottomRailY = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -24]);

  const primaryStat = COMPANY_STATS[0];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#EEF1F5] dark:bg-[#071324] text-[#0B1D36] dark:text-white pt-20 sm:pt-24 transition-colors duration-300"
    >
      {/* Subtle porcelain architectural lighting (deepest parallax plane) */}
      <motion.div
        style={{ y: bgLightY, scale: bgLightScale }}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_55%_at_50%_46%,rgba(255,255,255,0.86),transparent_72%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_50%_46%,rgba(29,84,166,0.34),transparent_72%)] will-change-transform"
        aria-hidden="true"
      />
      <motion.div
        style={{ y: dotGridY }}
        className="absolute -inset-y-20 inset-x-0 pointer-events-none opacity-[0.045] dark:opacity-[0.07] bg-[radial-gradient(#0B1D36_0.85px,transparent_0.85px)] dark:bg-[radial-gradient(#7DD3FC_0.85px,transparent_0.85px)] bg-[size:22px_22px] will-change-transform"
        aria-hidden="true"
      />

      {/* Main Editorial Poster Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-8 lg:pb-12">
        {/* Monumental Upper Brand Wordmark Band (fully visible above the orbital centerpiece) */}
        <motion.div
          style={{ y: wordmarkY, opacity: wordmarkOpacity, scale: wordmarkScale }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex justify-center items-center w-full mb-8 sm:mb-12 lg:mb-16 select-none will-change-transform"
        >
          <div className="w-full flex justify-center px-1 sm:px-2">
            <BrandLogo
              variant="auto"
              heightClass="h-[clamp(2.2rem,6vw,5.5rem)] max-w-full"
            />
          </div>
        </motion.div>

        {/* Central Sculptural Orb + Asymmetric Side Rails */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center w-full">
          {/* Left Rail */}
          <motion.div
            style={{ y: leftRailY, x: leftRailX }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 order-2 lg:order-1 flex flex-col justify-between gap-10 lg:min-h-[340px] text-center lg:text-left will-change-transform"
          >
            {/* Upper proof block echoing reference top-left stat */}
            {primaryStat && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]" aria-hidden="true" />
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight font-mono tabular-nums text-[#0B1D36] dark:text-white">
                    {primaryStat.value}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 tracking-wide">
                  {primaryStat.label} · {primaryStat.subtext}
                </p>
              </div>
            )}

            {/* Lower editorial copy preserving exact Zion Logic headline & description */}
            <div className="space-y-3.5 pt-5 border-t border-slate-300/80 dark:border-slate-700/70 max-w-sm mx-auto lg:mx-0">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1D54A6] dark:text-sky-300 font-semibold">
                Zion Logic Global Systems
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em] leading-[1.15] text-[#0B1D36] dark:text-white text-balance">
                Cloud intelligence.{' '}
                <span className="text-[#1D54A6] dark:text-sky-300">
                  Built for what's next.
                </span>
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Cloud, data and AI. Connected to move your business forward with resilient engineering and 24/7 operations.
              </p>
            </div>
          </motion.div>

          {/* Center Floating Sculptural Orbital Sphere (glowing + animated outer orbits) */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center relative py-6 lg:py-2">
            <motion.div
              style={{
                y: orbY,
                scale: orbScale,
                rotate: orbRotate,
                opacity: orbOpacity,
                filter: orbBlur,
              }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[560px] flex items-center justify-center will-change-transform"
            >
              {/* Breathing luminous cyan & cobalt aura behind the sphere */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [0.94, 1.08, 0.94],
                        opacity: [0.42, 0.72, 0.42],
                      }
                }
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.48)_0%,rgba(29,84,166,0.26)_42%,transparent_72%)] blur-2xl pointer-events-none"
              />

              {/* Soft ambient floor shadow breathing gently in sync */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: [1, 0.88, 1], opacity: [0.32, 0.18, 0.32] }
                }
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[56%] h-10 rounded-full bg-slate-900/25 dark:bg-sky-400/30 blur-2xl pointer-events-none"
              />

              {/* Rotating Outer Orbital Rings with luminous satellite nodes */}
              <svg
                viewBox="0 0 600 600"
                className="absolute -inset-[10%] w-[120%] h-[120%] pointer-events-none overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroFreshOrbitCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#1D54A6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="heroFreshOrbitSilver" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
                  </linearGradient>
                  <filter id="heroNodeGlow" x="-150%" y="-150%" width="400%" height="400%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Primary tilted glowing cyan orbit */}
                <g className="origin-center animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
                  <ellipse
                    cx="300"
                    cy="300"
                    rx="272"
                    ry="112"
                    transform="rotate(-18 300 300)"
                    fill="none"
                    stroke="url(#heroFreshOrbitCyan)"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="559"
                    cy="216"
                    r="5.5"
                    fill="#38BDF8"
                    filter="url(#heroNodeGlow)"
                  />
                  <circle cx="41" cy="384" r="3" fill="#22D3EE" opacity="0.8" />
                </g>

                {/* Counter-rotating delicate silver-cyan orbit */}
                <g className="origin-center animate-[spin_26s_linear_infinite_reverse] motion-reduce:animate-none">
                  <ellipse
                    cx="300"
                    cy="300"
                    rx="252"
                    ry="92"
                    transform="rotate(24 300 300)"
                    fill="none"
                    stroke="url(#heroFreshOrbitSilver)"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx="530"
                    cy="402"
                    r="4"
                    fill="#E0F2FE"
                    filter="url(#heroNodeGlow)"
                  />
                </g>
              </svg>

              {/* Floating & gently tilting 3D orbital sculpture */}
              <motion.img
                src={heroOrbitalSphere}
                alt="Zion Logic Cloud & AI Intelligence Architecture"
                referrerPolicy="no-referrer"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -14, 0],
                        rotate: [-3, 3, -3],
                        scale: [1, 1.03, 1],
                      }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_26px_46px_rgba(14,165,233,0.28)] dark:drop-shadow-[0_28px_58px_rgba(56,189,248,0.42)] will-change-transform"
              />
            </motion.div>
          </div>

          {/* Right Rail */}
          <motion.div
            style={{ y: rightRailY, x: rightRailX }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 order-3 flex flex-col justify-between gap-10 lg:min-h-[380px] items-center lg:items-end text-center lg:text-right will-change-transform"
          >
            {/* Upper numbered capability index matching /01 /02 /03 style */}
            <nav aria-label="Primary Capabilities" className="w-full max-w-[230px] space-y-2.5">
              {CAPABILITY_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center justify-center lg:justify-end text-xs sm:text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#0B1D36] dark:hover:text-sky-300 transition-colors group border-b border-slate-300/60 dark:border-slate-800 pb-2"
                >
                  <span className="group-hover:translate-x-0.5 lg:group-hover:-translate-x-0.5 transition-transform">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Lower Signature Circular Accent CTA matching reference */}
            <div className="flex flex-col items-center lg:items-end gap-4">
              <a
                href="#services"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#38BDF8] hover:bg-[#22D3EE] text-[#061326] flex flex-col items-center justify-center text-center px-4 shadow-[0_20px_45px_-12px_rgba(56,189,248,0.6)] hover:scale-105 transition-all duration-300 group"
              >
                <span className="text-xs font-extrabold leading-snug tracking-tight">
                  Explore our capabilities
                </span>
                <ArrowRight className="w-4 h-4 mt-1.5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenQuote}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#1D54A6] dark:hover:text-sky-300 underline-offset-4 hover:underline transition-colors"
              >
                <span>Talk to an expert</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Full-Width Hairline Enterprise Metric Rail preserving all 4 COMPANY_STATS */}
      <motion.div
        style={{ y: bottomRailY }}
        className="relative z-10 border-t border-slate-300/70 dark:border-slate-800/80 bg-white/60 dark:bg-[#051021]/65 backdrop-blur-sm will-change-transform"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
            {COMPANY_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 ${
                  idx > 0 ? 'lg:border-l lg:border-slate-300/70 dark:lg:border-slate-800 lg:pl-8' : ''
                }`}
              >
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-[#0B1D36] dark:text-white tabular-nums tracking-tight">
                  {stat.value}
                </span>
                <div className="leading-tight">
                  <span className="block text-xs font-semibold text-[#1D54A6] dark:text-sky-300">
                    {stat.label}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    {stat.subtext}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
