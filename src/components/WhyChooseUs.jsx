import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap,
  ShieldCheck,
  Globe2,
  Headphones,
  Briefcase
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95, y: 20 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="relative group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4AF37] to-transparent rounded-bl-full -z-0 opacity-10 blur-xl group-hover:opacity-30 transition-opacity duration-500" />
    
    <div className="relative z-10">
      <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#B38F24] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-110 transition-transform duration-500">
        <Icon className="text-[#0A1A3A]" size={28} />
      </div>
      <h3 className="text-2xl font-bold text-white mb-4 font-['Playfair_Display']">{title}</h3>
      <p className="text-white/70 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  </motion.div>
);

const WhyChooseUs = () => {
  const features = [
    {
      icon: Zap,
      title: 'Fast Processing',
      description: 'Lean, modern workflows designed from scratch — no legacy delays. We move faster because we were built to.',
      delay: 0.1
    },
    {
      icon: ShieldCheck,
      title: 'Secure & Compliant',
      description: 'Enterprise-grade data handling and strict confidentiality protocols protect your sensitive documents at every stage.',
      delay: 0.2
    },
    {
      icon: Globe2,
      title: '100+ Destinations',
      description: 'Comprehensive visa and passport support for over 100 countries, with an expanding global network of embassy contacts.',
      delay: 0.3
    },
    {
      icon: Headphones,
      title: 'Dedicated Support',
      description: 'Direct access to your assigned consultant — no call centres, no bots. Real people, real answers, fast.',
      delay: 0.4
    },
    {
      icon: Briefcase,
      title: 'Expert Team',
      description: 'Our consultants bring deep immigration knowledge and a genuine passion for getting every application approved.',
      delay: 0.5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#0A1A3A] relative overflow-hidden">
      {/* Background gradients and elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-[#0A1A3A]/0 to-[#0A1A3A]/0 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            The Gold Standard
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl lg:text-lg font-bold mb-6 text-white tracking-tight"
          >
            Why Choose <span className="text-[#D4AF37]">Us</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-lg"
          >
            Discover why clients choose TDS for fast, transparent, and professionally managed travel documentation — right from our very first day.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
