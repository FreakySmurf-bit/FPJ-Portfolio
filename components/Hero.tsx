import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as d3 from 'd3';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const d3Container = useRef<SVGSVGElement | null>(null);

  // D3 Background Animation
  useEffect(() => {
    if (d3Container.current) {
      const svg = d3.select(d3Container.current);
      const width = window.innerWidth;
      const height = window.innerHeight;

      svg.attr("width", width).attr("height", height);

      // Create nodes
      const nodesData = d3.range(40).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));

      // Draw lines between close nodes
      const linesGroup = svg.append("g").attr("class", "lines");
      const nodesGroup = svg.append("g").attr("class", "nodes");

      // Render loop
      const animate = () => {
        // Update positions
        nodesData.forEach(node => {
          node.x += node.vx;
          node.y += node.vy;

          // Bounce off walls
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        });

        // Draw Nodes
        const nodes = nodesGroup.selectAll("circle").data(nodesData);
        nodes.enter().append("circle")
          .attr("r", d => d.r)
          .attr("fill", "#C5A059")
          .attr("opacity", 0.3)
          .merge(nodes as any)
          .attr("cx", d => d.x)
          .attr("cy", d => d.y);
        nodes.exit().remove();

        // Draw Lines
        const lines = [];
        for (let i = 0; i < nodesData.length; i++) {
          for (let j = i + 1; j < nodesData.length; j++) {
            const dx = nodesData[i].x - nodesData[j].x;
            const dy = nodesData[i].y - nodesData[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 150) {
              lines.push({ source: nodesData[i], target: nodesData[j], opacity: 1 - distance / 150 });
            }
          }
        }

        const linkSelection = linesGroup.selectAll("line").data(lines);
        linkSelection.enter().append("line")
          .attr("stroke", "#C5A059")
          .attr("stroke-width", 0.5)
          .merge(linkSelection as any)
          .attr("x1", d => d.source.x)
          .attr("y1", d => d.source.y)
          .attr("x2", d => d.target.x)
          .attr("y2", d => d.target.y)
          .attr("opacity", d => d.opacity * 0.2); // Very subtle
        linkSelection.exit().remove();

        requestAnimationFrame(animate);
      };

      animate();
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] // Cubic bezier for "cinematic" slow ease
      }
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center">
      {/* D3 Background */}
      <svg ref={d3Container} className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none" />

      <motion.div
        className="z-10 text-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Monogram */}
        <motion.div variants={itemVariants} className="mb-12 flex justify-center">
            <div className="relative w-32 h-32 border border-gold/30 rounded-full flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-t border-gold rounded-full"
                />
                <span className="font-serif text-5xl text-gold tracking-widest">FPJ</span>
            </div>
        </motion.div>

        {/* Title */}
        <motion.h1 variants={itemVariants} className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight">
          Architecting <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
            Digital Ecosystems
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-4">
            <div className="h-px w-24 bg-gold/50"></div>
            <p className="font-sans text-sm md:text-base uppercase tracking-[0.3em] text-silver/80">
              Full Stack Developer | Laravel & React Specialist
            </p>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="bottom-12 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gold/60">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="bottom-12 flex flex-col items-center gap-2"
      >
        <a 
            href="/FREQUEMARF_M_PACULBA_JR_RESUME.pdf" // Placeholder for actual GitHub link
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 overflow-hidden border border-gold/30 text-gold font-sans text-sm uppercase tracking-[0.2em] transition-all duration-500 hover:border-gold"
        >
            <span className="relative z-10 flex items-center gap-2 group-hover:text-void transition-colors duration-500">
                View CV
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />
        </a>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent"></div>
      </motion.div>
    </section>
  );
};