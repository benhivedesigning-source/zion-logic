import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';

const SPRING_CONFIG = {
  stiffness: 110,
  damping: 26,
  mass: 0.35,
  restDelta: 0.001,
};

/**
 * Provides a silky spring-smoothed scroll progress value (0 → 1) for a target section.
 * Respects prefers-reduced-motion automatically.
 */
export function useSectionParallax(
  offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'] = ['start end', 'end start']
) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  return {
    ref,
    scrollYProgress,
    smoothProgress,
    prefersReducedMotion: Boolean(prefersReducedMotion),
  };
}

/**
 * Helper to create a reduced-motion-safe transform from a scroll progress MotionValue.
 */
export function useDepthTransform(
  progress: MotionValue<number>,
  range: [number, number],
  prefersReducedMotion: boolean,
  inputRange: [number, number] = [0, 1]
) {
  return useTransform(
    progress,
    inputRange,
    prefersReducedMotion ? [0, 0] : range
  );
}

/**
 * Thin scroll progress rail pinned cleanly along the very top edge of the viewport on the Home page.
 */
export const ScrollProgressRail: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#1D54A6] via-[#38BDF8] to-[#22D3EE] shadow-[0_0_10px_rgba(56,189,248,0.65)]"
    />
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Gently pans overflowing background imagery or media inside a clipped container
 * to create a refined editorial parallax window effect.
 */
export const ParallaxImageWindow: React.FC<ParallaxFrameProps> = ({
  children,
  offset = 24,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
  const y = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [-offset, offset]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
