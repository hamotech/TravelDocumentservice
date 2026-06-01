import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquareText } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto bg-gradient-to-br from-[#0A1A3A] to-[#0F2A5A] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-[#0A1A3A]/20"
        >
          {/* Abstract background graphics */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37] opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <h2 className="text-lg md:text-2xl lg:text-lg font-bold text-white mb-6 tracking-tight relative z-10">
            Start Your International <span className="text-[#D4AF37]">Journey</span> Today
          </h2>
          
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto relative z-10 font-light">
            Professional visa and travel documentation solutions trusted by global travelers and enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold rounded-full text-lg transition-all shadow-lg shadow-[#D4AF37]/30 flex items-center justify-center"
            >
              Apply Now
              <ArrowRight className="ml-3" size={22} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-5 border border-white/30 text-white hover:bg-white/10 font-bold rounded-full text-lg transition-all flex items-center justify-center backdrop-blur-sm"
            >
              <MessageSquareText className="mr-3" size={22} />
              Talk To Experts
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
