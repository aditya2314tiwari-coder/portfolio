import React from 'react';
import { motion } from 'framer-motion';
import { useAnimations } from '../hooks/useAnimations';

const skillCategories = [
  {
    title: "Languages",
    skills: ["Python", "Bash", "JavaScript", "HTML/CSS"]
  },
  {
    title: "Creative",
    skills: ["Adobe Premiere", "Lightroom", "DaVinci Resolve"]
  },
  {
    title: "Tools",
    skills: ["Git", "VS Code", "FFmpeg", "Framer"]
  },
  {
    title: "Soft Skills",
    skills: ["Visual Thinking", "Storytelling", "Attention to Detail"]
  }
];

const Skills = () => {
  const { hoverScale, fadeUpItem } = useAnimations();

  return (
    <section className="py-32 scroll-section gravity-element" id="skills">
      <h2 className="font-cinzel text-3xl md:text-5xl text-center mb-16 text-glow">Skill Fragments</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col gap-6">
            <h3 className="font-cinzel text-xl text-gold/80 border-b border-gold/20 pb-2">{category.title}</h3>
            <div className="flex flex-wrap gap-4">
              {category.skills.map((skill, sIdx) => (
                <motion.div
                  key={sIdx}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-cormorant tracking-wider cursor-default relative overflow-hidden group"
                  variants={hoverScale}
                  initial="rest"
                  whileHover="hover"
                >
                  <span className="relative z-10 group-hover:text-gold transition-colors">{skill}</span>
                  {/* Subtle hover glow ring effect */}
                  <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/50 rounded-full transition-all duration-300 transform scale-90 group-hover:scale-100 opacity-0 group-hover:opacity-100 shadow-[0_0_15px_rgba(201,168,76,0.3)]"></div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
