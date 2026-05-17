import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1200),
      setTimeout(() => setPhase(4), 2200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center z-10 relative">
        <motion.h1
          className="text-[6vw] font-display font-extrabold text-text-primary leading-tight tracking-tight"
        >
          {'WORK'.split('').map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 40, rotateX: 90 }}
              animate={phase >= 1 ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 90 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: phase >= 1 ? i * 0.05 : 0 }}
            >
              {char}
            </motion.span>
          ))}
          <br />
          {'TOGETHER'.split('').map((char, i) => (
            <motion.span
              key={i}
              className="inline-block text-primary"
              initial={{ opacity: 0, y: 40, rotateX: 90 }}
              animate={phase >= 2 ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 90 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: phase >= 2 ? i * 0.05 : 0 }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-[2vh] text-[1.5vw] text-text-secondary font-body font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          The ultimate platform for team collaboration.
        </motion.p>
      </div>
      
      {/* Central "Task" UI Card */}
      <motion.div
        className="absolute top-[60vh] w-[30vw] bg-white rounded-2xl shadow-2xl p-[2vw] border border-bg-muted"
        initial={{ opacity: 0, y: '20vh', scale: 0.8 }}
        animate={phase >= 4 ? { opacity: 1, y: '0vh', scale: 1 } : { opacity: 0, y: '20vh', scale: 0.8 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        <div className="flex items-center gap-[1vw] mb-[1.5vw]">
          <div className="w-[1.5vw] h-[1.5vw] rounded bg-bg-muted"></div>
          <div className="w-[12vw] h-[1.2vw] rounded bg-bg-muted"></div>
        </div>
        <div className="w-[20vw] h-[2vw] rounded bg-bg-muted mb-[1vw]"></div>
        <div className="w-[16vw] h-[1vw] rounded bg-bg-muted"></div>
      </motion.div>
    </motion.div>
  );
}