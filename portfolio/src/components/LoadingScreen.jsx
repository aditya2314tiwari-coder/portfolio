import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0: drawing line, 1: AT fades in, 2: wipe out

  useEffect(() => {
    // Stage 0 -> 1: Line draws, then text appears
    const t1 = setTimeout(() => setStage(1), 800);
    // Stage 1 -> 2: Text fades out, screen wipes
    const t2 = setTimeout(() => setStage(2), 1800);
    // Complete
    const t3 = setTimeout(() => onComplete(), 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div
          className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center pointer-events-none"
          exit={{ y: '-100vh', opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Gold progress line */}
          <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden mb-8">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gold"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </div>
          
          {/* AT Initials */}
          <motion.div
            className="font-cinzel text-4xl text-marble tracking-widest text-glow"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: stage >= 1 ? 1 : 0, scale: stage >= 1 ? 1 : 0.9 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            AT
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
