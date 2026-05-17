import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1000),
      setTimeout(() => setPhase(4), 1800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full max-w-[80vw] h-[60vh] relative">
        {/* Kanban Board Layout */}
        <div className="absolute inset-0 flex justify-between gap-[2vw]">
          {['To Do', 'In Progress', 'Review'].map((col, colIdx) => (
            <div key={col} className="flex-1 bg-white/50 backdrop-blur-sm rounded-xl p-[1vw] border border-bg-muted/50">
              <h3 className="text-[1.2vw] font-display font-bold text-text-secondary mb-[1vw]">{col}</h3>
              <div className="space-y-[1vw] relative h-full">
                
                {colIdx === 0 && (
                  <motion.div
                    className="w-full bg-white rounded-lg p-[1vw] shadow-sm border border-bg-muted"
                    initial={{ opacity: 0, y: 20 }}
                    animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="w-[60%] h-[1vw] bg-bg-muted rounded mb-[0.5vw]"></div>
                    <div className="w-[40%] h-[0.8vw] bg-bg-muted/50 rounded"></div>
                  </motion.div>
                )}

                {colIdx === 1 && (
                  <motion.div
                    className="w-full bg-white rounded-lg p-[1vw] shadow-md border-l-4 border-l-accent"
                    initial={{ opacity: 0, x: -50 }}
                    animate={phase >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  >
                    <div className="w-[80%] h-[1vw] bg-text-primary rounded mb-[0.5vw]"></div>
                    <div className="w-[50%] h-[0.8vw] bg-text-muted rounded mb-[1vw]"></div>
                    <div className="flex gap-[0.5vw]">
                      <div className="w-[1.5vw] h-[1.5vw] rounded-full bg-primary/20"></div>
                      <div className="w-[1.5vw] h-[1.5vw] rounded-full bg-secondary/20"></div>
                    </div>
                    
                    {/* Activity particles */}
                    {phase >= 3 && (
                      <>
                        <motion.div
                          className="absolute w-[0.5vw] h-[0.5vw] rounded-full bg-accent"
                          animate={{ y: [-10, -30], x: [0, 20], opacity: [1, 0] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        />
                        <motion.div
                          className="absolute w-[0.3vw] h-[0.3vw] rounded-full bg-primary"
                          animate={{ y: [-10, -40], x: [0, -15], opacity: [1, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: 0.5 }}
                        />
                      </>
                    )}
                  </motion.div>
                )}

                {colIdx === 2 && (
                  <motion.div
                    className="w-full bg-white rounded-lg p-[1vw] shadow-sm border border-bg-muted"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={phase >= 4 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <div className="w-[70%] h-[1vw] bg-bg-muted rounded mb-[0.5vw]"></div>
                    <div className="w-[30%] h-[0.8vw] bg-bg-muted/50 rounded"></div>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}