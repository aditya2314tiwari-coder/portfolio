import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-32 scroll-section gravity-element flex justify-center" id="contact">
      <div className="w-full max-w-2xl glass-panel p-10 md:p-16 relative overflow-hidden group">
        
        {/* Decorative corner accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold/50"></div>
        <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-gold/50"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-gold/50"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-gold/50"></div>

        <div className="text-center mb-12">
          <h2 className="font-cinzel text-3xl md:text-4xl text-glow mb-4">Let's Create Something</h2>
          <p className="font-cormorant italic text-xl text-marble/70">Open to freelance, collaborations &amp; opportunities</p>
        </div>

        <form className="flex flex-col gap-8">
          <div className="relative group/input">
            <input 
              type="text" 
              id="name"
              required
              className="w-full bg-transparent border-b border-white/20 pb-2 text-marble font-cormorant text-lg focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
              placeholder="Name"
            />
            <label htmlFor="name" className="absolute left-0 -top-6 text-sm font-cinzel tracking-widest text-gold/70 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-marble/50 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-gold/70 peer-focus:text-glow">NAME</label>
          </div>

          <div className="relative group/input">
            <input 
              type="email" 
              id="email"
              required
              className="w-full bg-transparent border-b border-white/20 pb-2 text-marble font-cormorant text-lg focus:outline-none focus:border-gold transition-colors peer placeholder-transparent"
              placeholder="Email"
            />
            <label htmlFor="email" className="absolute left-0 -top-6 text-sm font-cinzel tracking-widest text-gold/70 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-marble/50 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-gold/70 peer-focus:text-glow">EMAIL</label>
          </div>

          <div className="relative group/input mt-4">
            <textarea 
              id="message"
              required
              rows={3}
              className="w-full bg-transparent border-b border-white/20 pb-2 text-marble font-cormorant text-lg focus:outline-none focus:border-gold transition-colors peer placeholder-transparent resize-none"
              placeholder="Message"
            ></textarea>
           <label htmlFor="message" className="absolute left-0 -top-6 text-sm font-cinzel tracking-widest text-gold/70 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-marble/50 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-gold/70 peer-focus:text-glow">MESSAGE</label>
          </div>

          <div className="flex justify-between items-center mt-6">
            <div className="flex gap-6">
              <a href="#" className="text-marble/60 hover:text-gold transition-all hover:scale-110"><Github size={24} /></a>
              <a href="#" className="text-marble/60 hover:text-gold transition-all hover:scale-110"><Linkedin size={24} /></a>
              <a href="#" className="text-marble/60 hover:text-gold transition-all hover:scale-110"><Instagram size={24} /></a>
            </div>

            <button type="submit" className="relative px-8 py-3 overflow-hidden border border-gold text-gold font-cinzel text-sm tracking-widest group/btn hover:text-void transition-colors">
              <span className="relative z-10">SUBMIT</span>
              {/* Shimmer / Fill effect */}
              <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            </button>
          </div>
        </form>

      </div>
    </section>
  );
};

export default Contact;
