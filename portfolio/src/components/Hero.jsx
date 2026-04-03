import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { triggerGravityFlip } from '../hooks/useAnimations';

const Hero = () => {
  const clickCount = useRef(0);

  const handleAvatarClick = () => {
    clickCount.current += 1;
    if (clickCount.current === 5) {
      triggerGravityFlip();
      clickCount.current = 0;
    }
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center pt-20" id="hero">
      
      {/* 3D Avatar Area constructed with CSS/Framer Math for maximum crispness */}
      <div className="relative w-64 h-64 mb-12 flex items-center justify-center gravity-element">
        {/* Soft golden radial glow emanating from behind */}
        <div className="absolute inset-0 bg-gold/20 rounded-full blur-3xl" />
        
        {/* Large Slow Outer Ring */}
        <motion.div 
          className="absolute inset-[-40px] border border-white/5 rounded-full"
          style={{ borderLeftColor: 'rgba(201,168,76,0.3)', borderRightColor: 'rgba(201,168,76,0.1)' }}
          animate={{ rotateZ: 360, rotateX: 60, rotateY: 20 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Mid Medium Ring */}
        <motion.div 
          className="absolute inset-[-10px] border border-white/10 rounded-full"
          style={{ borderTopColor: 'rgba(201,168,76,0.5)' }}
          animate={{ rotateZ: -360, rotateX: 45, rotateY: -30 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Satellites */}
        <motion.div 
          className="absolute w-full h-full"
          animate={{ rotateZ: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-2 h-2 bg-gold rounded-full shadow-[0_0_10px_rgba(201,168,76,1)] absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </motion.div>

        {/* Breathing Avatar Center */}
        <motion.div 
          className="relative w-32 h-32 rounded-full border border-gold/30 bg-black/40 backdrop-blur-md flex items-center justify-center cursor-pointer overflow-hidden z-10"
          animate={{ scale: [1.0, 1.05, 1.0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          onClick={handleAvatarClick}
        >
          {/* Subtle noise texture over avatar background */}
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] mix-blend-overlay"></div>
          
          <span className="font-cinzel text-4xl text-marble tracking-widest text-glow z-10">AT</span>
        </motion.div>
      </div>

      <motion.div 
        className="text-center gravity-element z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h1 className="font-cinzel text-5xl md:text-7xl mb-4 text-glow">Aditya Tiwari</h1>
        <p className="font-cormorant italic text-xl md:text-2xl text-marble/80 mb-10 max-w-2xl mx-auto">
          Photographer &middot; Developer &middot; Visual Storyteller
        </p>

        <div className="flex items-center justify-center gap-6">
          <a href="#projects" className="px-8 py-3 border border-gold/50 text-marble font-cinzel tracking-widest text-sm hover:bg-gold/10 hover:border-gold transition-all duration-300 relative group overflow-hidden">
            <span className="relative z-10">View Work</span>
          </a>
          <a href="#" className="px-8 py-3 border border-white/20 text-marble font-cinzel tracking-widest text-sm hover:border-gold/50 transition-all duration-300 relative group overflow-hidden">
            <span className="relative z-10">Download CV</span>
          </a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 gravity-element"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-gold absolute top-0"
            animate={{ top: ['-50%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "circInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
