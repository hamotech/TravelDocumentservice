import React from 'react';
import { motion } from 'framer-motion';
import { FileUp, CheckCircle2, Cog, BadgeCheck, Truck } from 'lucide-react';

const ProcessStep = ({ icon: Icon, title, description, step, isLast }) => (
  <div className="relative flex flex-col items-center group">
    {!isLast && (
      <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-gold-500/50 to-transparent z-0" />
    )}
    
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="w-20 h-20 bg-navy-800 border-2 border-gold-500/30 rounded-full flex items-center justify-center mb-6 relative z-10 group-hover:border-gold-500 transition-colors duration-500"
    >
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gold-500 text-navy-950 rounded-full flex items-center justify-center font-bold text-sm">
        {step}
      </div>
      <Icon className="text-gold-500 group-hover:scale-110 transition-transform" size={32} />
    </motion.div>
    
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm text-center max-w-[200px] leading-relaxed">
      {description}
    </p>
  </div>
);

const Process = () => {
  const steps = [
    {
      icon: FileUp,
      title: 'Submit Documents',
      description: 'Upload or courier your documents to our secure facility.',
      step: '01'
    },
    {
      icon: CheckCircle2,
      title: 'Verification',
      description: 'Our experts review every detail for compliance.',
      step: '02'
    },
    {
      icon: Cog,
      title: 'Processing',
      description: 'We handle all interactions with embassies and authorities.',
      step: '03'
    },
    {
      icon: BadgeCheck,
      title: 'Approval',
      description: 'Confirmation of successful processing and quality check.',
      step: '04'
    },
    {
      icon: Truck,
      title: 'Delivery',
      description: 'Secure courier delivery of your documents to your doorstep.',
      step: '05'
    }
  ];

  return (
    <section id="process" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#f4b73b,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 font-bold uppercase tracking-widest mb-4"
          >
            How it Works
          </motion.h4>
          <h2 className="text-lg md:text-2xl font-bold mb-6 text-white">
            Seamless <span className="text-gradient-gold">Timeline</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-0">
          {steps.map((step, index) => (
            <ProcessStep 
              key={index} 
              {...step} 
              isLast={index === steps.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
