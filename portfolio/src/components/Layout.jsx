import React, { useEffect } from 'react';
import Navbar from './Navbar';
import ParticleField from './ParticleField';
import CustomCursor from './CustomCursor';
import { useAnimations } from '../hooks/useAnimations';

const Layout = ({ children }) => {
  // Initialize global animations
  useAnimations();

  useEffect(() => {
    // Subtle parallax effect on mouse move for the whole body
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16; // max 8px offset each way
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      document.documentElement.style.setProperty('--mouse-x', `${-x}px`);
      document.documentElement.style.setProperty('--mouse-y', `${-y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <ParticleField />
      
      {/* Content wrapper with slight parallax translation mapped to CSS vars */}
      <div 
        className="relative z-10 w-full min-h-screen flex flex-col"
        style={{ transform: 'translate(var(--mouse-x, 0), var(--mouse-y, 0))', transition: 'transform 0.1s ease-out' }}
      >
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
