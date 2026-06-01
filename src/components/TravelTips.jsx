import React from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, ShieldAlert, Wallet, CalendarX2, FileDigit } from 'lucide-react';

const TipCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white border border-gray-100 p-8 rounded-[2rem] hover:shadow-[0_15px_40px_rgba(10,26,58,0.08)] transition-all duration-300 group"
  >
    <div className="w-14 h-14 bg-[#0A1A3A]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
      <Icon className="text-[#0A1A3A]" size={28} />
    </div>
    <h3 className="text-xl font-bold text-[#0A1A3A] mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const TravelTips = () => {
  const tips = [
    {
      icon: CalendarClock,
      title: 'Apply Early',
      desc: 'Submit your visa application at least 3-4 weeks prior to your intended travel date to account for unexpected processing delays.',
      delay: 0.1
    },
    {
      icon: ShieldAlert,
      title: 'Check Passport Validity',
      desc: 'Ensure your passport has at least 6 months of validity remaining from your planned date of return.',
      delay: 0.2
    },
    {
      icon: Wallet,
      title: 'Prepare Financial Docs',
      desc: 'Maintain clear and updated bank statements for the last 3-6 months to prove sufficient funds for your trip.',
      delay: 0.3
    },
    {
      icon: CalendarX2,
      title: 'Verify Embassy Holidays',
      desc: 'Processing times pause during public holidays of both your home country and the destination country.',
      delay: 0.4
    },
    {
      icon: FileDigit,
      title: 'Keep Digital Copies',
      desc: 'Always keep secure digital copies of your passport, visa, and important travel documents accessible on your phone or cloud storage.',
      delay: 0.5
    }
  ];

  return (
    <section className="py-24 bg-[#0A1A3A] relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <circle cx="100" cy="0" r="80" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="100" cy="0" r="60" fill="none" stroke="#D4AF37" strokeWidth="1" />
          <circle cx="100" cy="0" r="40" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="8 8" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
            >
              Expert Advice
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-2xl font-bold text-white tracking-tight leading-[1.1]"
            >
              Essential <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Travel Tips</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-md text-lg"
          >
            Follow these expert guidelines to ensure a smooth, hassle-free visa application process and secure international journey.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {tips.map((tip, index) => (
            <TipCard key={index} {...tip} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelTips;
