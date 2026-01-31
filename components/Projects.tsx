import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Map, Shield, Wrench, ArrowRight, ChartArea } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  visualType: 'chart' | 'security' | 'gear';
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    id: 1,
    title: "OFARM",
    subtitle: "AI-Driven Agriculture Platform",
    description: "A comprehensive platform integrating geospatial mapping and AI to optimize farm outputs. Features real-time market prediction engines powered by Laravel and React.",
    tech: ["Laravel", "React", "Leaflet.js", "AI Integration"],
    visualType: 'chart',
    icon: <Map className="w-6 h-6 text-gold" />
  },
  {
    id: 2,
    title: "Private File Hosting",
    subtitle: "Encrypted Cloud Infrastructure",
    description: "Secure, self-hosted cloud storage solution utilizing VPN encryption for maximum data sovereignty. Built on a robust LEMP stack with Tailscale integration.",
    tech: ["LEMP", "Tailscale", "Ubuntu", "Nginx", 'Laravel 12', 'React'],
    visualType: 'security',
    icon: <Shield className="w-6 h-6 text-gold" />
  },
  {
    id: 3,
    title: "CDBIS",
    subtitle: "Academic extension-driven solution for enhancing local governance",
    description: "An integrated e-governance platform designed to modernize barangay operations by streamlining administrative tasks and improving access to information for officials and residents.",
    tech: ["Laravel 12", "React", "MySQL"],
    visualType: 'gear',
    icon: <ChartArea className="w-6 h-6 text-gold" />
  }
];

// Dummy data for the abstract chart
const data = [
  { name: 'Jan', uv: 4000 },
  { name: 'Feb', uv: 3000 },
  { name: 'Mar', uv: 2000 },
  { name: 'Apr', uv: 2780 },
  { name: 'May', uv: 1890 },
  { name: 'Jun', uv: 2390 },
  { name: 'Jul', uv: 3490 },
];

export const Projects: React.FC = () => {
  return (
    <section className="py-32 bg-void">
      <div className="px-6 md:px-24 lg:px-32 mb-24">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-l border-gold pl-6"
        >
            <h2 className="font-serif text-4xl text-white mb-2">Selected Works</h2>
            <p className="font-sans text-sm text-gold uppercase tracking-widest">The Dark Gallery</p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-32 px-4 md:px-0">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center mt-32"
      >
        <a 
            href="/projects"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 overflow-hidden border border-gold/30 text-gold font-sans text-sm uppercase tracking-[0.2em] transition-all duration-500 hover:border-gold"
        >
            <span className="relative z-10 flex items-center gap-2 group-hover:text-void transition-colors duration-500">
                See More Projects
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
        </a>
      </motion.div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden">
       <div className={`max-w-7xl mx-auto w-full flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 px-6 md:px-12`}>
         
         {/* Text Content */}
         <motion.div 
            className="w-full md:w-1/2 z-10"
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1, ease: "easeOut" }}
         >
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-full border border-gold/20 bg-gold/5">
                    {project.icon}
                </div>
                <span className="font-sans text-xs text-gold uppercase tracking-widest">0{project.id}</span>
            </div>
            
            <h3 className="font-serif text-4xl md:text-5xl text-white mb-4 leading-tight">
                {project.title}
            </h3>
            <p className="font-serif text-xl text-silver/70 italic mb-8">
                {project.subtitle}
            </p>
            
            <p className="font-sans text-base text-silver/60 leading-relaxed mb-8 max-w-md">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-3">
                {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 border border-white/10 text-xs text-silver/50 uppercase tracking-wider hover:border-gold/50 hover:text-gold transition-colors">
                        {t}
                    </span>
                ))}
            </div>
         </motion.div>

         {/* Abstract Visual */}
         <motion.div 
            className="w-full md:w-1/2 h-[400px] md:h-[500px] relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.2 }}
         >
             <div className="absolute inset-0 bg-glass-black border border-white/5 backdrop-blur-sm overflow-hidden group">
                {/* Glass Glare */}
                <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-shine" />
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/50"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/50"></div>

                {/* Content based on type */}
                <div className="w-full h-full flex items-center justify-center p-8">
                    {project.visualType === 'chart' && (
                        <div className="w-full h-64 opacity-60">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <Line 
                                        type="monotone" 
                                        dataKey="uv" 
                                        stroke="#C5A059" 
                                        strokeWidth={2} 
                                        dot={{r: 4, fill: '#050505', strokeWidth: 2}}
                                    />
                                    <XAxis dataKey="name" hide />
                                    <YAxis hide />
                                </LineChart>
                            </ResponsiveContainer>
                            <p className="text-center mt-4 font-mono text-xs text-gold/50 animate-pulse">AI PREDICTION MODEL ACTIVE</p>
                        </div>
                    )}

                    {project.visualType === 'security' && (
                        <div className="text-center">
                            <div className="w-32 h-32 mx-auto border border-gold/30 rounded-lg flex items-center justify-center relative mb-4">
                                <div className="absolute inset-2 border border-gold/10 rounded"></div>
                                <Shield className="w-12 h-12 text-gold animate-pulse" />
                            </div>
                            <div className="font-mono text-xs text-green-500/70 space-y-1">
                                <p>&gt; ENCRYPTING TRAFFIC...</p>
                                <p>&gt; VPN TUNNEL ESTABLISHED</p>
                                <p>&gt; 100% SECURE</p>
                            </div>
                        </div>
                    )}

                    {project.visualType === 'gear' && (
                         <div className="relative w-40 h-40 flex items-center justify-center">
                             <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-2 border-dashed border-gold/30 rounded-full"
                             />
                             <motion.div 
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 border border-white/10 rounded-full"
                             />
                             <ChartArea className="w-10 h-10 text-silver/50" />
                         </div>
                    )}
                </div>
             </div>
         </motion.div>

       </div>
    </div>
  );
};
