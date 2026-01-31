
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { ARCHIVE_PROJECTS } from '../data';

export interface Project {
  id: string;
  year: string;
  name: string;
  category: ProjectCategory;
  challenge: string;
  solution: string;
  techStack: string[];
  CaseStudy?: string;
  sourceUrl?: string;
  previewImage?: string;
}

export enum ProjectCategory {
  ALL = 'All',
  FULLSTACK = 'Fullstack',
  // AUTOMATION = 'Automation',
}

const ProjectPage: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>(ProjectCategory.ALL);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const filteredProjects = ARCHIVE_PROJECTS.filter(p => 
    filter === ProjectCategory.ALL || p.category === filter
  );

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#050505] text-[#E0E0E0] overflow-hidden"
    >
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <Link to="/" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-colors hover:text-[#C5A059]">
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
        <div className="text-[#C5A059] text-[10px] tracking-[0.2em] font-medium">
          LOCAL TIME — {currentTime.toLocaleTimeString('en-US', { hour12: false })}
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-6 md:px-12 overflow-hidden">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="text-[5vw] font-serif leading-none uppercase select-none pointer-events-none whitespace-nowrap"
        >
          Project Archive / The Repository
        </motion.h1>
        
        <div className="mt-[2vw] relative z-10">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xs md:text-sm max-w-md tracking-wider opacity-60 font-light italic"
          >
            A curated collection of digital architecture, experiments, and full-stack solutions.
          </motion.p>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="px-6 md:px-12 mb-12">
        <div className="flex gap-8 border-b border-[#C5A059] border-opacity-20 pb-4 overflow-x-auto no-scrollbar">
          {Object.values(ProjectCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative py-2 text-[10px] tracking-[0.2em] uppercase font-medium transition-colors ${
                filter === cat ? 'text-[#C5A059]' : 'text-silver opacity-40 hover:opacity-100'
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute bottom-[-17px] left-0 w-full h-[1px] bg-[#C5A059]"
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Project List */}
      <main className="px-6 md:px-12 pb-40">
        <div className="flex flex-col">
          {filteredProjects.map((project, index) => (
            <ProjectRow 
              key={project.id} 
              project={project} 
              index={index} 
              onHover={() => setHoveredProject(project.id)}
              onLeave={() => setHoveredProject(null)}
            />
          ))}
        </div>
      </main>

      {/* Floating Preview */}
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, x: mousePos.x + 20, y: mousePos.y + 20 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200, mass: 0.5 }}
            className="fixed top-0 left-0 w-64 h-40 pointer-events-none z-[60] rounded-sm overflow-hidden border border-[#C5A05933] shadow-2xl"
          >
             <div className="absolute inset-0 bg-[#C5A059] opacity-10 mix-blend-overlay" />
             <img 
               src={ARCHIVE_PROJECTS.find(p => p.id === hoveredProject)?.previewImage} 
               alt="Preview" 
               className="w-full h-full object-cover filter grayscale brightness-50"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border border-[#C5A059] rounded-full flex items-center justify-center animate-pulse">
                   <div className="w-8 h-[1px] bg-[#C5A059]" />
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ProjectRow: React.FC<{ 
  project: Project; 
  index: number; 
  onHover: () => void; 
  onLeave: () => void 
}> = ({ project, index, onHover, onLeave }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.8 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group"
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col md:flex-row md:items-center py-10 border-b border-[#C5A059] border-opacity-10 cursor-pointer transition-all hover:pl-4 group"
      >
        <div className="w-20 text-[#C5A059] text-[10px] tracking-widest font-mono opacity-60 mb-2 md:mb-0">
          {project.year}
        </div>
        <div className="flex-1">
          <h3 className="text-2xl md:text-4xl font-serif text-[#E0E0E0] group-hover:text-[#C5A059] transition-colors duration-500">
            {project.name}
          </h3>
        </div>
        <div className="mt-4 md:mt-0 md:text-right">
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-40 font-medium">
            {project.category}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-[#0a0a0a] bg-opacity-50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12 px-4 md:px-20 border-b border-[#C5A059] border-opacity-10">
              <div>
                <h4 className="text-[10px] tracking-widest text-[#C5A059] uppercase mb-4 opacity-60 font-bold underline underline-offset-8">The Challenge</h4>
                <p className="text-sm leading-relaxed opacity-80 max-w-lg">{project.challenge}</p>
                
                <h4 className="text-[10px] tracking-widest text-[#C5A059] uppercase mt-8 mb-4 opacity-60 font-bold underline underline-offset-8">The Solution</h4>
                <p className="text-sm leading-relaxed opacity-80 max-w-lg">{project.solution}</p>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] tracking-widest text-[#C5A059] uppercase mb-4 opacity-60 font-bold">Tech Architecture</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tag => (
                      <span key={tag} className="px-3 py-1 border border-[#C5A05933] text-[9px] tracking-wider uppercase text-[#E0E0E0] opacity-60 hover:opacity-100 hover:border-[#C5A059] transition-all">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-12 flex gap-6">
                  {project.CaseStudy && (
                    <motion.a 
                      href={project.CaseStudy}
                      target='_blank'
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 text-[#C5A059] text-[10px] tracking-widest uppercase font-bold hover:underline"
                    >
                      <ExternalLink size={14} /> Live View
                    </motion.a>
                  )}
                  {project.sourceUrl && (
                    <motion.a 
                      href={project.sourceUrl}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 text-[#C5A059] text-[10px] tracking-widest uppercase font-bold hover:underline"
                    >
                      <Github size={14} /> Source Code
                    </motion.a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectPage;
