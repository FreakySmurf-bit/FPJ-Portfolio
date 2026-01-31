import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const skills = [
    "Laravel 12", "React JS", "Inertia.js", "Tailwind CSS", "Bootstrap",
    "MySQL", "N8N Automation", "TypeScript", "Google Data Analytics",
    'HTML', 'CSS', 'Javascript', 'PHP', "LEMP Stack", "Git", "Github"
  ];

  return (
    <section className="py-32 px-4 flex justify-center relative overflow-hidden">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-20">
            <h2 className="font-serif text-4xl text-white mb-4">Technical Constellation</h2>
            <p className="font-sans text-xs text-silver/40 uppercase tracking-[0.2em]">Core Competencies</p>
        </div>

        <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/10"
        >
            {/* Flashlight Overlay */}
            <div 
                className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(197, 160, 89, 0.15), transparent 40%)`
                }}
            />

            {skills.map((skill, index) => (
                <SkillItem key={index} name={skill} />
            ))}
        </div>
      </div>
    </section>
  );
};

const SkillItem: React.FC<{ name: string }> = ({ name }) => {
  return (
    <div className="group relative p-12 flex flex-col items-center justify-center border border-white/5 bg-void transition-colors duration-500 hover:bg-white/[0.02]">
        <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="relative z-20 font-sans text-lg font-light text-silver/60 group-hover:text-gold transition-colors duration-300 tracking-wide">
            {name}
        </span>
        {/* Corner markers */}
        <div className="absolute top-2 right-2 w-1 h-1 bg-gold/30 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-2 left-2 w-1 h-1 bg-gold/30 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};