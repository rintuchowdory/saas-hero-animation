import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 1600),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center bg-success/5"
      initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
      animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="w-[12vw] h-[12vw] rounded-full bg-success flex items-center justify-center shadow-[0_0_4vw_rgba(16,185,129,0.4)] relative"
        initial={{ scale: 0, rotate: -180 }}
        animate={phase >= 1 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <svg className="w-[6vw] h-[6vw] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <motion.path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
            initial={{ pathLength: 0 }}
            animate={phase >= 2 ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </svg>

        {/* Confetti particles */}
        {phase >= 2 && Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1vw] h-[1vw] rounded-full"
            style={{ 
              backgroundColor: ['#4F46E5', '#8B5CF6', '#14B8A6', '#F59E0B'][i % 4],
            }}
            initial={{ x: 0, y: 0, scale: 0 }}
            animate={{ 
              x: Math.cos(i * 30 * Math.PI / 180) * 15 + 'vw', 
              y: Math.sin(i * 30 * Math.PI / 180) * 15 + 'vw',
              scale: [0, 1, 0],
              opacity: [1, 1, 0]
            }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        ))}
      </motion.div>

      <motion.h2
        className="mt-[4vh] text-[4vw] font-display font-extrabold text-success"
        initial={{ opacity: 0, y: 30 }}
        animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        Project Shipped.
      </motion.h2>
    </motion.div>
  );
}