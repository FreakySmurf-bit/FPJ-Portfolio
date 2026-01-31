import React from 'react';
import { motion } from 'framer-motion';

export const Experience: React.FC = () => {
  const experiences = [
    {
      company: "Bluebeans Systems Inc.",
      location: "Sibulan, Philippines",
      role: "Full Stack Web Development Intern",
      period: "March 2025 - June 2025",
      description: "Engineered backend modules in Laravel for OFARM, optimizing market predictions for 50+ farms."
    },
    // Add more if needed
  ];

  return (
    <section className="py-32 px-6 md:px-24 lg:px-32 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 border-l border-gold pl-6"
      >
        <h2 className="font-serif text-4xl text-white mb-2">Experience</h2>
        <p className="font-sans text-sm text-gold uppercase tracking-widest">Professional Trajectory</p>
      </motion.div>

      <div className="flex flex-col gap-16">
        {experiences.map((exp, index) => (
          <ExperienceItem key={index} data={exp} />
        ))}
      </div>
    </section>
  );
};

const ExperienceItem: React.FC<{ data: any }> = ({ data }) => {
  return (
    <motion.div
      className="group relative py-8 border-b border-white/5 cursor-default transition-colors duration-500 hover:border-white/20"
      initial={{ opacity: 0.5 }}
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4">
        <h3 className="font-serif text-2xl md:text-3xl text-white group-hover:text-gold transition-colors duration-300">
          {data.company}
        </h3>
        <span className="font-sans text-xs text-silver/60 uppercase tracking-wider mt-2 md:mt-0">
          {data.period}
        </span>
      </div>
      
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div className="md:w-1/3">
            <p className="font-sans text-sm text-gold/80 uppercase tracking-wide mb-1">{data.role}</p>
            <p className="font-sans text-xs text-silver/40">{data.location}</p>
        </div>
        <div className="md:w-2/3">
            <p className="font-sans text-lg text-silver/90 leading-relaxed font-light">
                {data.description}
            </p>
        </div>
      </div>

      {/* Hover Line Animation */}
      <motion.div 
        className="absolute bottom-0 left-0 h-[1px] bg-gold w-0"
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
    </motion.div>
  );
};