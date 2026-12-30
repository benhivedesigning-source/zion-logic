import React from 'react';
import { motion } from 'framer-motion';

export const FloatingElements: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        animate={{
          y: [0, -25, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 left-[10%] w-72 h-72 rounded-full border border-blue-500/20 bg-gradient-to-tr from-blue-500/5 to-cyan-500/10 blur-[2px]"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [360, 180, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[40%] right-[8%] w-96 h-96 rounded-full border border-[#0B69FF]/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/10"
      />

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[70%] left-[15%] w-48 h-48 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-2xl"
      />
    </div>
  );
};
