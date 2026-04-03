import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const projectsData = [
  {
    name: "LensLog",
    description: "A Python-powered photo metadata organizer and EXIF tag viewer.",
    tags: ["Python", "ExifTool", "PyQt5"],
    link: "#"
  },
  {
    name: "CineEdit AI",
    description: "Smart video editing assistant using Python and FFmpeg automation.",
    tags: ["Python", "FFmpeg", "OpenCV"],
    link: "#"
  },
  {
    name: "AuraFrame",
    description: "Generative art tool that creates wallpapers from photo color palettes.",
    tags: ["React", "Three.js", "Python"],
    link: "#"
  }
];

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const y = e.clientY - rect.top; // y position within the element
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 8 deg tilt)
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative w-full h-[320px] rounded-sm transform-gpu group cursor-pointer"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -12 }} // Lifts on hover
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="w-full h-full glass-panel flex flex-col p-8 transition-shadow duration-300 group-hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] group-hover:border-gold/30"
        animate={{ rotateX: rotation.x, rotateY: rotation.y }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
      >
        <div className="flex-1">
          <h3 className="font-cinzel text-2xl text-marble mb-4 group-hover:text-glow transition-all">{project.name}</h3>
          <p className="font-cormorant text-lg text-marble/70">{project.description}</p>
        </div>
        
        <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center group-hover:border-gold/20 transition-colors">
          <div className="flex gap-3 text-xs font-cormorant tracking-widest text-gold/60">
            {project.tags.map((tag, i) => (
              <span key={i}>{tag}</span>
            ))}
          </div>
          <a href={project.link} className="font-cinzel text-sm text-marble group-hover:text-gold transition-colors flex items-center gap-2">
            View <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section className="py-32 scroll-section gravity-element" id="projects">
      <h2 className="font-cinzel text-3xl md:text-5xl text-center mb-20 text-glow">Selected Works</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, idx) => (
          <ProjectCard key={idx} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
