import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Users, Clock, FileCheck, CheckCircle, Award, Target, Verified } from 'lucide-react';

const StatCard = ({ value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-primary-blue/5 border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500"
  >
    <h3 className="text-xl font-black text-primary-blue mb-3 tracking-tight">{value}</h3>
    <p className="text-xs text-gray-400 font-bold uppercase tracking-[0.2em]">{label}</p>
  </motion.div>
);

const About = ({ aboutImgPath }) => {
  const stats = [
    { value: '100+', label: 'Destinations Covered', delay: 0.1 },
    { value: '24h', label: 'Express Processing', delay: 0.2 },
    { value: '100%', label: 'Client Commitment', delay: 0.3 },
    { value: '2026', label: 'Est. Singapore', delay: 0.4 },
  ];

  return (
    <div id="about" className="bg-white">
      {/* About Section */}
      <section className="py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-[2px] bg-accent-yellow" />
                <span className="text-accent-yellow font-bold uppercase tracking-[0.3em] text-xs">Singapore Heritage</span>
              </div>
              
              <h2 className="text-xl font-bold mb-10 leading-[1.1] text-primary-blue">
                Trusted Partner in <br />
                <span className="text-accent-yellow font-['Playfair_Display'] italic">Global Mobility</span>
              </h2>
              
              <div className="space-y-8 mb-12">
                <p className="text-gray-500 text-lg leading-relaxed">
                  TRAVEL DOCUMENT SERVICES (TDS) PTE. LTD. is a freshly incorporated Singapore company
                  born from a passion for making global travel simple, fast, and stress-free.
                  We combine modern technology with hands-on expertise to serve individuals and enterprises alike.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6">
                   <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary-blue/5 rounded-xl flex items-center justify-center shrink-0">
                         <Target className="text-primary-blue" size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-primary-blue mb-1">Results-Oriented</h4>
                         <p className="text-xs text-gray-400">98% success rate in visa approvals.</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-accent-yellow/10 rounded-xl flex items-center justify-center shrink-0">
                         <Verified className="text-accent-yellow" size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-primary-blue mb-1">Transparent Process</h4>
                         <p className="text-xs text-gray-400">Real-time tracking and updates.</p>
                      </div>
                   </div>
                </div>
              </div>
              
              <Link to="/about" className="inline-block"><button className="btn-primary px-12 py-4 w-full">Our Story</button></Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-gray-50">
                <img 
                  src={aboutImgPath} 
                  alt="Singapore Landmark" 
                  className="w-full h-[300px] sm:h-[400px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-2 sm:-bottom-10 sm:-right-6 bg-primary-blue p-5 sm:p-8 rounded-3xl shadow-2xl border border-white/10 max-w-[160px] sm:max-w-[200px] text-center"
              >
                <div className="w-12 h-12 bg-accent-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                   <Award className="text-primary-blue" size={24} />
                </div>
                <p className="text-white text-sm font-black leading-tight uppercase tracking-widest">
                  Building Trust <br />
                  <span className="text-accent-yellow">Delivering Results</span>
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
