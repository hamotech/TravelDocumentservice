import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall, Plane } from 'lucide-react';

const ServicesHero = () => {
  return (
    <section className="relative pt-40 pb-24 lg:pt-48 lg:pb-32 bg-[#0A1A3A] overflow-hidden">
      {/* Background with Animated Map and Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A3A] to-[#0A1A3A]/90 z-0" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay">
        <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M100,200 Q200,100 300,200 T500,200 T700,200 T900,200" stroke="white" fill="none" strokeWidth="0.5" />
          <path d="M150,250 Q250,150 350,250 T550,250 T750,250 T950,250" stroke="white" fill="none" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          className="absolute top-1/4 left-0 opacity-20"
          animate={{ x: ["-10%", "120%"], y: [0, -100], rotate: [15, 5, 15] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Plane size={80} className="text-[#D4AF37]" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">Expert Solutions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl md:text-lg lg:text-lg font-bold mb-8 text-white tracking-tight leading-[1.1]"
          >
            Our Professional <span className="text-[#D4AF37]">Travel & Documentation</span> Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/70 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Comprehensive visa, passport, immigration, and business travel solutions designed for individuals, enterprises, and international travelers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto overflow-hidden rounded-full p-[1px]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-yellow-300 to-[#D4AF37] rounded-full animate-pulse"></span>
              <div className="relative bg-gradient-to-b from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] transition-colors px-10 py-4 rounded-full flex items-center justify-center text-[#0A1A3A] font-bold text-lg">
                Apply Now
                <ArrowRight className="inline-block ml-3 group-hover:translate-x-1 transition-transform" size={22} />
              </div>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 text-lg border-2 border-white/30 text-white rounded-full hover:bg-white/10 transition-colors font-semibold flex items-center justify-center"
            >
              <PhoneCall className="mr-3" size={20} />
              Contact Experts
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
