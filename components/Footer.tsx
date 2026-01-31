import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 border-t border-white/5 bg-void relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
        >
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">
                Ready to build the future?
            </h2>
            <a 
                href="mailto:frequemarfpaculbajr@gmail.com"
                className="inline-block px-8 py-4 border border-gold text-gold font-sans text-sm uppercase tracking-widest hover:bg-gold hover:text-void transition-all duration-500"
            >
                Initiate Collaboration
            </a>
        </motion.div>

        {/* Signature SVG */}
        <div className="w-64 mx-auto mb-12 opacity-80">
             <svg viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                <motion.path 
                    d="M20,50 Q50,10 80,50 T140,50 T200,50" 
                    fill="none" 
                    stroke="#E0E0E0" 
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                />
                <text x="150" y="80" fontFamily="Cinzel" fontSize="14" fill="#C5A059" textAnchor="middle" letterSpacing="2">
                    FREQUEMARF PACULBA JR.
                </text>
            </svg>
        </div>

        <div className="flex justify-center gap-8 mb-8">
            <SocialLink href="https://www.linkedin.com/in/frequemarf-paculba-90b3b327b/" icon={<Linkedin className="w-5 h-5" />} />
            <SocialLink href="https://github.com/FreakySmurf-bit" icon={<Github className="w-5 h-5" />} />
            <SocialLink href="mailto:frequemarfpaculbajr@gmail.com" icon={<Mail className="w-5 h-5" />} />
        </div>

        <p className="font-sans text-xs text-silver/30 uppercase tracking-wider">
            © 2026 Frequemarf Paculba Jr. All Rights Reserved.
        </p>
      </div>

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
    <a 
        href={href} 
        className="p-2 text-silver/50 hover:text-gold transition-colors duration-300 border border-transparent hover:border-gold/20 rounded-full"
    >
        {icon}
    </a>
);