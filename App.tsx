import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Custom cursor state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return (
    <div className="bg-void min-h-screen text-silver selection:bg-gold selection:text-void relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-50"
        style={{ scaleX }}
      />

      {/* Custom Cursor Follower (Subtle Glow) */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full pointer-events-none blur-[100px] z-0 mix-blend-screen"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 400, mass: 0.5 }}
      />

      <main className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </div>
  );
};

export default App;