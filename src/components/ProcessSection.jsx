import React from 'react';
import { motion } from 'framer-motion';
import { FileUp, FileCheck, RefreshCw, PlaneTakeoff } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      icon: FileUp,
      title: 'Consultation',
      description: 'Provide your details and requirements through our secure online portal or in-person consultation.',
    },
    {
      icon: FileCheck,
      title: 'Documentation',
      description: 'Our experts meticulously review all your documents to ensure strict compliance with embassy regulations.',
    },
    {
      icon: RefreshCw,
      title: 'Processing',
      description: 'We handle all liaison with relevant authorities and track your application until approval.',
    },
    {
      icon: PlaneTakeoff,
      title: 'Approval',
      description: 'Receive your approved documentation safely and securely, ready for your international journey.',
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Streamlined Experience
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            How Our <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Process Works</span>
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0" />
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] to-[#B38F24] -translate-y-1/2 z-0 transform origin-left scale-x-0 transition-transform duration-1000 ease-out" />

          <div className="grid lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative text-center group"
                >
                  <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-gray-50 flex items-center justify-center shadow-xl mb-8 group-hover:border-[#D4AF37] transition-colors duration-500 relative z-10">
                    <div className="absolute inset-2 bg-gradient-to-br from-[#0A1A3A] to-[#0F2A5A] rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <Icon className="text-white" size={32} />
                    </div>
                    {/* Step Number Badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0A1A3A] font-bold text-sm shadow-md border-2 border-white">
                      {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#0A1A3A] mb-4">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed px-4">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
