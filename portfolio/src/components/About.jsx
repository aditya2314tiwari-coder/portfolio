import React from 'react';

const About = () => {
  return (
    <section className="py-32 scroll-section gravity-element" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Bio Card */}
        <div className="glass-panel glass-panel-hover p-10 md:p-14 relative overflow-hidden group">
          {/* Subtle noise texture Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{
            backgroundImage: "url('data:image/svg+xml;utf8,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')"
          }}></div>

          <h2 className="font-cinzel text-3xl md:text-5xl text-gold mb-6 relative z-10 text-glow">About Me</h2>
          <p className="font-cormorant text-lg md:text-2xl leading-relaxed text-marble/90 relative z-10">
            I'm Aditya — a Python developer with a passion for visual storytelling through photography and video editing. I build things that are both functional and beautiful, where code meets creative vision.
          </p>
          
          <div className="mt-8 relative z-10">
            <div className="w-16 h-[1px] bg-gold/50 group-hover:w-full transition-all duration-700 ease-in-out"></div>
          </div>
        </div>

        {/* Right: Decorative Element */}
        <div className="relative h-[400px] flex justify-center items-center">
          <div className="w-full max-w-sm aspect-square border border-white/5 relative rotate-45 transform transition-transform duration-1000 hover:rotate-90 hover:border-gold/30">
            <div className="absolute inset-4 border border-white/10 -rotate-12"></div>
            <div className="absolute inset-8 border border-gold/20 rotate-12"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Horizontal Divider */}
      <div className="mt-32 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
    </section>
  );
};

export default About;
