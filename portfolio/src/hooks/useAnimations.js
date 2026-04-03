import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useAnimations = () => {
  useEffect(() => {
    // Scroll Animations: Fades + slides up via GSAP ScrollTrigger
    const sections = gsap.utils.toArray('.scroll-section');
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1, 
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Framer Motion Variants for Micro-interactions
  const hoverScale = {
    rest: { scale: 1 },
    hover: { scale: 1.08, transition: { type: "spring", stiffness: 400, damping: 10 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeUpItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { ease: "easeOut", duration: 0.6 } }
  };

  return { hoverScale, staggerContainer, fadeUpItem };
};

export const triggerGravityFlip = () => {
  // Easter egg: gravity flip animation
  gsap.to('.gravity-element', {
    y: '-=200',
    rotation: 'random(-15, 15)',
    duration: 1.5,
    ease: "power2.inOut",
    yoyo: true,
    repeat: 1
  });
};
