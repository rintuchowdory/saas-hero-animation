import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(5px)' }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="absolute top-[35vh] w-[40vw] bg-white rounded-2xl shadow-2xl p-[2vw] border border-bg-muted z-10"
        initial={{ scale: 0.9, y: '10vh' }}
        animate={{ scale: 1, y: '0vh' }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        <div className="flex items-center justify-between mb-[2vw]">
          <div className="flex items-center gap-[1vw]">
            <div className="w-[2vw] h-[2vw] rounded-full bg-accent/20 flex items-center justify-center">
              <div className="w-[1vw] h-[1vw] rounded-full bg-accent"></div>
            </div>
            <div className="text-[1.5vw] font-display font-bold text-text-primary">Q3 Launch Campaign</div>
          </div>
          <div className="px-[1vw] py-[0.5vw] rounded-full bg-warning/10 text-warning text-[1vw] font-bold">
            In Progress
          </div>
        </div>

        {/* Cursor 1 */}
        <motion.div
          className="absolute text-primary"
          initial={{ opacity: 0, x: '-5vw', y: '5vw' }}
          animate={phase >= 1 ? { opacity: 1, x: '2vw', y: '8vw' } : { opacity: 0, x: '-5vw', y: '5vw' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2">
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.8c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 00-.85.35z" />
          </svg>
          <div className="bg-primary text-white text-[0.8vw] px-[0.5vw] py-[0.2vw] rounded-md mt-1 inline-block">Jane</div>
        </motion.div>

        {/* Cursor 2 */}
        <motion.div
          className="absolute text-secondary"
          initial={{ opacity: 0, x: '35vw', y: '-2vw' }}
          animate={phase >= 2 ? { opacity: 1, x: '25vw', y: '4vw' } : { opacity: 0, x: '35vw', y: '-2vw' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2">
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.8c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 00-.85.35z" />
          </svg>
          <div className="bg-secondary text-white text-[0.8vw] px-[0.5vw] py-[0.2vw] rounded-md mt-1 inline-block">Alex</div>
        </motion.div>

        <div className="space-y-[1vw]">
          <div className="w-full h-[1.5vw] rounded bg-bg-muted"></div>
          <div className="w-[80%] h-[1.5vw] rounded bg-bg-muted"></div>
          <div className="w-[90%] h-[1.5vw] rounded bg-bg-muted"></div>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-[10vh] text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-[3vw] font-display font-bold text-text-primary">Everyone on the same page</h2>
      </motion.div>
    </motion.div>
  );
}