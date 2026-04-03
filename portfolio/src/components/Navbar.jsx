import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Howl } from 'howler';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [muted, setMuted] = useState(true);
  const soundRef = useRef(null);

  useEffect(() => {
    // Initialize Howler sound
    soundRef.current = new Howl({
      src: ['https://actions.google.com/sounds/v1/water/ocean_waves_steady.ogg'], // placeholder ambient drone
      loop: true,
      volume: 0,
      autoplay: false,
    });

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (soundRef.current) soundRef.current.unload();
    };
  }, []);

  const toggleSound = () => {
    if (muted) {
      soundRef.current.play();
      soundRef.current.fade(0, 0.2, 2000); // fade in to 20% volume
      setMuted(false);
    } else {
      soundRef.current.fade(0.2, 0, 1000);
      setTimeout(() => soundRef.current.pause(), 1000);
      setMuted(true);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
      scrolled 
        ? 'py-4 bg-void/70 backdrop-blur-md border-b border-gold/30 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' 
        : 'py-6 bg-transparent border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex justify-between items-center">
        <a href="#" className="font-cinzel text-xl tracking-widest text-marble text-glow">AT</a>
        
        <nav className="flex items-center gap-8">
          <ul className="hidden md:flex items-center gap-8 font-cormorant text-lg text-marble/80">
            <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
            <li><a href="#skills" className="hover:text-gold transition-colors">Skills</a></li>
            <li><a href="#projects" className="hover:text-gold transition-colors">Projects</a></li>
            <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
          </ul>
          
          <button 
            onClick={toggleSound}
            className="text-marble/80 hover:text-gold transition-colors flex items-center justify-center p-2 rounded-full hover:bg-white/5"
            aria-label="Toggle Sound"
            title="Toggle Ambient Audio"
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
