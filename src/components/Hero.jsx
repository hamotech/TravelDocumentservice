import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plane, ShieldCheck, Globe2, ChevronDown } from 'lucide-react';

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Holy See", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine State", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

const PURPOSES = ["Business", "Tourism", "Work", "Student", "Medical", "Transit"];

const Hero = ({ bgPath }) => {
  const [selectedPurpose, setSelectedPurpose] = useState("Business");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1A3A] pb-12 pt-[120px] lg:pt-[130px] lg:pb-24">
      {/* Background Image with Deep Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ 
          backgroundImage: `url(${bgPath})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A3A]/90 to-[#0A1A3A]/60 backdrop-blur-[2px]" />
      
      {/* Animated map overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay">
        <svg viewBox="0 0 1000 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M100,200 Q200,100 300,200 T500,200 T700,200 T900,200" stroke="white" fill="none" strokeWidth="0.5" />
          <path d="M150,250 Q250,150 350,250 T550,250 T750,250 T950,250" stroke="white" fill="none" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-0 opacity-40"
          animate={{ x: ["-10%", "120%"], y: [0, -100], rotate: [15, 5, 15] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Plane size={60} className="text-[#D4AF37] drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
            <ShieldCheck className="text-[#D4AF37]" size={14} />
            <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em]">Enterprise-Grade Security</span>
          </div>

          <h1 className="text-base md:text-2xl font-bold mb-6 tracking-tight leading-[1.1] text-white">
            Fast & Reliable <br />
            <span className="text-[#D4AF37]">Travel Documentation</span> <br />
            Services
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed font-light">
            Singapore's newest premium travel documentation consultancy — built from the ground up with
            speed, transparency, and enterprise-grade care at every step.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <Link to="/apply" className="w-full sm:w-auto">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group w-full overflow-hidden rounded-full p-[1px]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] via-yellow-300 to-[#D4AF37] rounded-full animate-pulse"></span>
                <div className="relative bg-gradient-to-b from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] transition-colors px-10 py-4 rounded-full flex items-center justify-center text-[#0A1A3A] font-bold text-lg">
                  Apply Now
                  <ArrowRight className="inline-block ml-3 group-hover:translate-x-1 transition-transform" size={22} />
                </div>
              </motion.div>
            </Link>
            <Link to="/services" className="w-full sm:w-auto">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-10 py-4 text-lg border-2 border-white/30 text-white rounded-full hover:bg-white/10 transition-colors font-semibold flex items-center justify-center"
              >
                Explore Services
              </motion.div>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-base font-bold text-white mb-1">100+</p>
              <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Destinations</p>
            </div>
            <div>
              <p className="text-base font-bold text-white mb-1">24h</p>
              <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Express Service</p>
            </div>
            <div>
              <p className="text-base font-bold text-[#D4AF37] mb-1">100%</p>
              <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Commitment</p>
            </div>
            <div>
              <p className="text-base font-bold text-white mb-1">24/7</p>
              <p className="text-xs text-white/60 uppercase tracking-wider font-bold">Support</p>
            </div>
          </div>
        </motion.div>

        {/* Floating Visa Checker Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-6 sm:p-8 shadow-2xl relative overflow-visible">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-transparent rounded-full opacity-30 blur-2xl" />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-white/10">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Globe2 className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Visa Requirements</h3>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Citizen of</label>
                  <div className="relative">
                    <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none">
                      <option value="" disabled>Select country...</option>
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
                    <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none">
                      <option value="" disabled>Select destination...</option>
                      {COUNTRIES.map(country => (
                        <option key={country} value={country} className="text-gray-900">{country}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Travel Purpose</label>
                  <div className="grid grid-cols-3 gap-2">
                    {PURPOSES.map(purpose => (
                      <button 
                        key={purpose}
                        onClick={() => setSelectedPurpose(purpose)}
                        className={`px-2 py-3 rounded-xl border text-sm font-semibold transition-all ${
                          selectedPurpose === purpose 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-white shadow-[0_0_15px_rgba(212,175,55,0.2)]' 
                            : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {purpose}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-widest ml-1">Processing Type</label>
                  <div className="relative">
                    <select defaultValue="" className="w-full bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-white font-semibold appearance-none focus:ring-2 focus:ring-[#D4AF37] outline-none">
                      <option value="" disabled>Select processing type...</option>
                      <option value="standard" className="text-gray-900">Standard Processing</option>
                      <option value="express" className="text-gray-900">Express Processing</option>
                      <option value="urgent" className="text-gray-900">Urgent Processing</option>
                    </select>
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Link to="/visa-guide" className="w-full">
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl py-4 text-sm transition-all flex items-center justify-center cursor-pointer"
                    >
                      Check Requirements
                    </motion.div>
                  </Link>
                  <Link to="/apply" className="w-full">
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold rounded-2xl py-4 text-sm shadow-lg shadow-[#D4AF37]/20 transition-all flex items-center justify-center cursor-pointer"
                    >
                      Start Application
                    </motion.div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

