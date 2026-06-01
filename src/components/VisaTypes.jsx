import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plane, Briefcase, GraduationCap, Stethoscope, RefreshCcw, Users, HardHat } from 'lucide-react';

const VisaTypeCard = ({ icon: Icon, title, desc, eligibility, time, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/30 transition-all duration-300 flex flex-col h-full group"
  >
    <div className="flex items-center space-x-4 mb-6">
      <div className="w-16 h-16 bg-[#0A1A3A]/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#0A1A3A] transition-colors duration-300">
        <Icon className="text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors duration-300" size={28} />
      </div>
      <h3 className="text-2xl font-bold text-[#0A1A3A] font-['Playfair_Display']">{title}</h3>
    </div>
    
    <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-grow">
      {desc}
    </p>

    <div className="space-y-4 mb-8 bg-gray-50 p-5 rounded-xl border border-gray-100">
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Eligibility</p>
        <p className="text-sm font-semibold text-[#0A1A3A]">{eligibility}</p>
      </div>
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Avg. Processing Time</p>
        <p className="text-sm font-semibold text-[#0A1A3A]">{time}</p>
      </div>
    </div>

    <Link to="/apply" className="w-full mt-auto block">
      <div className="w-full py-4 text-sm font-bold text-[#0A1A3A] border-2 border-[#0A1A3A]/10 rounded-xl hover:bg-[#0A1A3A] hover:text-white hover:border-[#0A1A3A] transition-colors duration-300 flex items-center justify-center group/btn">
        Apply Now <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
      </div>
    </Link>
  </motion.div>
);

const VisaTypes = () => {
  const types = [
    { icon: Plane, title: 'Tourist Visa', desc: 'Designed for individuals traveling for leisure, sightseeing, or short vacations.', eligibility: 'Valid passport, travel itinerary, proof of funds', time: '5 - 15 Days', delay: 0.1 },
    { icon: Briefcase, title: 'Business Visa', desc: 'For corporate professionals attending meetings, conferences, or short-term work.', eligibility: 'Company invitation letter, employment proof', time: '5 - 10 Days', delay: 0.2 },
    { icon: HardHat, title: 'Work Visa', desc: 'Long-term visa for individuals seeking employment or sponsored by a foreign company.', eligibility: 'Confirmed job offer, sponsorship documents', time: '30 - 90 Days', delay: 0.3 },
    { icon: GraduationCap, title: 'Student Visa', desc: 'For students enrolled in recognized educational institutions abroad.', eligibility: 'University acceptance letter, financial support', time: '15 - 45 Days', delay: 0.4 },
    { icon: Stethoscope, title: 'Medical Visa', desc: 'Allows individuals to travel abroad specifically for medical treatment or surgery.', eligibility: 'Hospital appointment, medical records', time: '3 - 7 Days (Expedited)', delay: 0.5 },
    { icon: RefreshCcw, title: 'Transit Visa', desc: 'Required for passing through a country en route to your final destination.', eligibility: 'Onward ticket, destination visa', time: '1 - 3 Days', delay: 0.6 },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Visa Categories
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Types of <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Visas</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {types.map((type, index) => (
            <VisaTypeCard key={index} {...type} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisaTypes;
