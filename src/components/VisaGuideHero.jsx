import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plane, ChevronDown } from 'lucide-react';

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Argentina", "Australia", "Austria", "Bangladesh", "Belgium", "Brazil", "Canada", "China", "Colombia", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece", "India", "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Malaysia", "Mexico", "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan", "Philippines", "Poland", "Portugal", "Russia", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sweden", "Switzerland", "Thailand", "Turkey", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"
];
const PURPOSES = ["Business", "Tourism", "Work", "Student", "Medical", "Transit"];

const VisaGuideHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 bg-[#0A1A3A] overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A3A] to-[#0A1A3A]/80 z-0" />
      
      {/* Animated map overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay z-0">
        <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M100,200 Q200,100 300,200 T500,200 T700,200 T900,200" stroke="white" fill="none" strokeWidth="1" />
          <path d="M150,250 Q250,150 350,250 T550,250 T750,250 T950,250" stroke="white" fill="none" strokeWidth="1" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">Comprehensive Visa Portal</span>
          </div>

          <h1 className="text-xl md:text-lg lg:text-lg font-bold mb-6 tracking-tight leading-[1.1] text-white">
            Global Visa Guide & <br />
            <span className="text-[#D4AF37]">Travel Requirements</span>
          </h1>

          <p className="text-xl text-white/70 mb-10 max-w-2xl leading-relaxed font-light">
            Get complete visa information, travel documentation support, and professional visa assistance trusted by enterprises and international travelers worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group w-full sm:w-auto overflow-hidden rounded-full p-[1px]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-yellow-300 to-[#D4AF37] rounded-full animate-pulse"></span>
              <div className="relative bg-gradient-to-b from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] transition-colors px-10 py-4 rounded-full flex items-center justify-center text-[#0A1A3A] font-bold text-lg">
                Check Requirements
                <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={22} />
              </div>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 text-lg border-2 border-white/30 text-white rounded-full hover:bg-white/10 transition-colors font-semibold flex items-center justify-center"
            >
              Apply Now
            </motion.button>
          </div>
        </motion.div>

        {/* Right Side - Interactive Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Decorative floating airplane */}
          <motion.div
            className="absolute -top-12 -right-8 z-20 pointer-events-none"
            animate={{
              y: [0, -15, 0],
              rotate: [15, 12, 15]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Plane size={60} className="text-[#D4AF37] drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
          </motion.div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 md:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <h2 className="text-base font-bold text-white mb-8 font-['Playfair_Display'] flex items-center relative z-10">
              <span className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mr-4">
                <span className="w-3 h-3 bg-[#D4AF37] rounded-full animate-pulse" />
              </span>
              Visa Requirements
            </h2>

            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Citizen Of</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none transition-colors hover:bg-white/10">
                    <option value="" disabled>Select nationality...</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country} className="text-gray-900">{country}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Destination</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none transition-colors hover:bg-white/10">
                    <option value="" disabled>Select destination...</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country} className="text-gray-900">{country}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Travel Purpose</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none transition-colors hover:bg-white/10">
                    <option value="" disabled>Select purpose...</option>
                    {PURPOSES.map(purpose => (
                      <option key={purpose} value={purpose} className="text-gray-900">{purpose}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold rounded-2xl py-5 text-lg shadow-[0_10px_20px_rgba(212,175,55,0.3)] transition-all mt-4"
              >
                Get Started
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisaGuideHero;
