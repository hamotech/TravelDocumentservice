import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, FileText, ArrowRight, CheckCircle2 } from 'lucide-react';

const DestinationCard = ({ country, flag, time, type, docs, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,26,58,0.08)] transition-all duration-500 group relative overflow-hidden flex flex-col h-full"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0A1A3A]/5 to-transparent rounded-bl-full -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10 flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
      <h3 className="text-2xl font-bold text-[#0A1A3A] font-['Playfair_Display']">{country}</h3>
      <div className="text-lg shadow-sm rounded-md overflow-hidden">{flag}</div>
    </div>
    
    <div className="relative z-10 space-y-6 flex-grow">
      <div className="flex items-center space-x-3 text-gray-600">
        <div className="w-10 h-10 rounded-full bg-[#0A1A3A]/5 flex items-center justify-center shrink-0">
          <Clock size={18} className="text-[#0A1A3A]" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Processing Time</p>
          <p className="font-semibold text-[#0A1A3A]">{time}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3 text-gray-600">
        <div className="w-10 h-10 rounded-full bg-[#0A1A3A]/5 flex items-center justify-center shrink-0">
          <FileText size={18} className="text-[#0A1A3A]" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Visa Type</p>
          <p className="font-semibold text-[#0A1A3A]">{type}</p>
        </div>
      </div>

      <div className="pt-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Required Documents</p>
        <ul className="space-y-2">
          {docs.map((doc, idx) => (
            <li key={idx} className="flex items-start text-sm font-medium text-gray-600">
              <CheckCircle2 size={16} className="text-[#D4AF37] mr-2 mt-0.5 shrink-0" />
              {doc}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <Link to="/apply" className="relative z-10 w-full mt-8 bg-[#0A1A3A]/5 hover:bg-[#0A1A3A] text-[#0A1A3A] hover:text-white transition-colors duration-300 py-4 rounded-xl font-bold flex items-center justify-center group/btn block">
      Apply Now <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
    </Link>
  </motion.div>
);

const PopularDestinations = () => {
  const destinations = [
    { country: 'Singapore', flag: '🇸🇬', time: '3 - 5 Days', type: 'e-Visa / Tourist', docs: ['Passport Copy', 'Recent Photo', 'Flight Itinerary'], delay: 0.1 },
    { country: 'United States', flag: '🇺🇸', time: '15 - 30 Days', type: 'B1/B2 Multiple Entry', docs: ['DS-160 Form', 'Interview Required', 'Bank Statements'], delay: 0.2 },
    { country: 'United Kingdom', flag: '🇬🇧', time: '15 - 21 Days', type: 'Standard Visitor', docs: ['Biometrics', 'Financial Proof', 'Accommodation'], delay: 0.3 },
    { country: 'Canada', flag: '🇨🇦', time: '14 - 28 Days', type: 'Visitor / eTA', docs: ['Biometrics', 'Travel History', 'Proof of Funds'], delay: 0.4 },
    { country: 'Australia', flag: '🇦🇺', time: '10 - 20 Days', type: 'Subclass 600', docs: ['Online Application', 'Bank Statements', 'Employment Letter'], delay: 0.5 },
    { country: 'China', flag: '🇨🇳', time: '4 - 7 Days', type: 'L / M Visa', docs: ['Invitation Letter', 'Original Passport', 'Photo (Spec)'], delay: 0.6 },
    { country: 'UAE (Dubai)', flag: '🇦🇪', time: '2 - 4 Days', type: 'e-Visa (30/60 Days)', docs: ['Passport Copy', 'Color Photo', 'Flight Ticket'], delay: 0.1 },
    { country: 'Japan', flag: '🇯🇵', time: '5 - 7 Days', type: 'Temporary Visitor', docs: ['Original Passport', 'Bank Cert', 'ITR'], delay: 0.2 },
    { country: 'Germany', flag: '🇩🇪', time: '10 - 15 Days', type: 'Schengen Visa', docs: ['Travel Insurance', 'Flight/Hotel', 'Schengen Form'], delay: 0.3 },
    { country: 'France', flag: '🇫🇷', time: '10 - 15 Days', type: 'Schengen Visa', docs: ['Travel Insurance', 'Flight/Hotel', 'Schengen Form'], delay: 0.4 },
    { country: 'India', flag: '🇮🇳', time: '3 - 5 Days', type: 'e-Visa', docs: ['Passport Copy', 'Digital Photo', 'Application Form'], delay: 0.5 },
    { country: 'Malaysia', flag: '🇲🇾', time: '2 - 4 Days', type: 'e-Visa / eNTRI', docs: ['Passport Copy', 'Digital Photo', 'Return Ticket'], delay: 0.6 }
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Top Destinations
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Popular <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Visa Guides</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            Explore detailed requirements and fast-track processing options for the world's most visited destinations.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <DestinationCard key={index} {...dest} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
