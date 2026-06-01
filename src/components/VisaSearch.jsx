import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Globe2 } from 'lucide-react';

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Argentina", "Australia", "Austria", "Bangladesh", "Belgium", "Brazil", "Canada", "China", "Colombia", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece", "India", "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Malaysia", "Mexico", "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan", "Philippines", "Poland", "Portugal", "Russia", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sweden", "Switzerland", "Thailand", "Turkey", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"
];

const PURPOSES = ["Tourism", "Business", "Work", "Student", "Medical", "Transit"];

const VisaSearch = () => {
  const [selectedPurpose, setSelectedPurpose] = useState("Tourism");

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 relative z-10 -mt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_20px_50px_rgba(10,26,58,0.1)] border border-gray-100"
        >
          <div className="flex items-center space-x-4 mb-10 pb-8 border-b border-gray-100">
            <div className="bg-[#0A1A3A]/5 p-4 rounded-2xl">
              <Globe2 className="text-[#0A1A3A]" size={32} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0A1A3A] font-['Playfair_Display']">Check Visa Requirements</h2>
              <p className="text-gray-500 mt-1">Select your nationality and destination to get started</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Left Column - Dropdowns */}
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-[#0A1A3A] uppercase tracking-widest ml-1">Citizen Of</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-5 text-[#0A1A3A] font-bold text-lg appearance-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all cursor-pointer hover:bg-gray-100">
                    <option value="" disabled>Select your nationality...</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={24} />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-bold text-[#0A1A3A] uppercase tracking-widest ml-1">Destination Country</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-5 text-[#0A1A3A] font-bold text-lg appearance-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all cursor-pointer hover:bg-gray-100">
                    <option value="" disabled>Select your destination...</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={24} />
                </div>
              </div>
            </div>

            {/* Right Column - Purpose & CTA */}
            <div className="space-y-8 flex flex-col justify-between">
              <div className="space-y-3">
                <label className="text-sm font-bold text-[#0A1A3A] uppercase tracking-widest ml-1">Travel Purpose</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PURPOSES.map(purpose => (
                    <button 
                      key={purpose}
                      onClick={() => setSelectedPurpose(purpose)}
                      className={`px-4 py-4 rounded-xl border-2 text-sm font-bold transition-all duration-300 ${
                        selectedPurpose === purpose 
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0A1A3A] shadow-md' 
                          : 'border-gray-100 text-gray-500 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {purpose}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold rounded-2xl py-6 text-xl shadow-xl shadow-[#D4AF37]/30 flex items-center justify-center transition-all mt-auto"
              >
                <Search className="mr-3" size={24} />
                Check Requirements
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisaSearch;
