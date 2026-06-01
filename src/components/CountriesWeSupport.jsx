import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe } from 'lucide-react';

const continents = [
  { name: 'Asia', count: '45+ Countries' },
  { name: 'Europe', count: '40+ Countries' },
  { name: 'Americas', count: '35+ Countries' },
  { name: 'Africa', count: '50+ Countries' },
  { name: 'Oceania', count: '15+ Countries' }
];

const CountriesWeSupport = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Global Reach
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl lg:text-lg font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Countries We <span className="text-[#D4AF37]">Support</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            We process documentation for virtually every country across the globe, leveraging our extensive network of embassy connections.
          </motion.p>
        </div>

        <div className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[600px] bg-[#0A1A3A]/5 rounded-[3rem] border border-gray-100 overflow-hidden flex items-center justify-center p-8">
          {/* Abstract SVG Map representation */}
          <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
            <Globe className="text-[#0A1A3A] w-[150%] h-[150%] md:w-[100%] md:h-[100%] opacity-10" />
            <svg viewBox="0 0 1000 500" className="absolute w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Simplified curves to represent global connections */}
              <path d="M100,250 Q300,50 500,250 T900,250" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" />
              <path d="M200,350 Q400,150 600,350 T800,150" fill="none" stroke="#0A1A3A" strokeWidth="1" strokeDasharray="3,3" />
            </svg>
          </div>

          {/* Interactive Map Pins */}
          <div className="relative w-full h-full">
            {[
              { top: '30%', left: '20%', label: 'North America' },
              { top: '60%', left: '25%', label: 'South America' },
              { top: '25%', left: '50%', label: 'Europe' },
              { top: '55%', left: '55%', label: 'Africa' },
              { top: '35%', left: '75%', label: 'Asia' },
              { top: '70%', left: '85%', label: 'Oceania' }
            ].map((pin, index) => (
              <motion.div
                key={index}
                className="absolute flex flex-col items-center group cursor-pointer"
                style={{ top: pin.top, left: pin.left }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-[#D4AF37] rounded-full animate-ping opacity-20 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-[#D4AF37] relative z-10 group-hover:scale-110 transition-transform">
                    <MapPin size={18} className="text-[#0A1A3A]" />
                  </div>
                </div>
                <div className="mt-3 bg-white px-4 py-2 rounded-xl shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 whitespace-nowrap z-20">
                  <span className="font-bold text-[#0A1A3A]">{pin.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {continents.map((continent, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
            >
              <h4 className="font-bold text-[#0A1A3A] text-xl mb-2">{continent.name}</h4>
              <p className="text-[#D4AF37] font-semibold text-sm">{continent.count}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesWeSupport;
