import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, FileUp, ShieldCheck, PlaneTakeoff } from 'lucide-react';

const VisaProcessTimeline = () => {
  const steps = [
    {
      icon: MapPin,
      title: 'Submit Application',
      description: 'Choose your travel destination and determine the specific visa requirements and eligibility.',
    },
    {
      icon: FileUp,
      title: 'Upload Documents',
      description: 'Upload or provide all required documentation, including passport, photos, and financial proof.',
    },
    {
      icon: ShieldCheck,
      title: 'Verification',
      description: 'Our expert team verifies your documents and submits them securely to the respective embassy.',
    },
    {
      icon: PlaneTakeoff,
      title: 'Approval',
      description: 'Receive your approved visa securely and get ready to embark on your international journey.',
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Clear & Simple
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Simple Visa <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Application Process</span>
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Timeline Line for Mobile */}
          <div className="lg:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#D4AF37] to-[#0A1A3A] opacity-20" />
          
          {/* Horizontal Timeline Line for Desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-gray-100" />
          <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] to-[#B38F24] origin-left scale-x-0 transition-transform duration-1000 ease-out z-0" />

          <div className="grid lg:grid-cols-4 gap-10 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative flex lg:flex-col items-start lg:items-center text-left lg:text-center group"
                >
                  <div className="shrink-0 w-16 h-16 lg:w-24 lg:h-24 bg-white rounded-full border-4 border-gray-50 flex items-center justify-center shadow-lg mb-0 lg:mb-8 mr-6 lg:mr-0 group-hover:border-[#D4AF37] transition-colors duration-500 relative z-10">
                    <div className="w-10 h-10 lg:w-16 lg:h-16 bg-[#0A1A3A]/5 rounded-full flex items-center justify-center group-hover:bg-[#0A1A3A] transition-colors duration-500">
                      <Icon className="text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors duration-500" size={28} />
                    </div>
                    {/* Step Number Badge */}
                    <div className="absolute -top-1 -right-1 lg:-top-2 lg:-right-2 w-6 h-6 lg:w-8 lg:h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0A1A3A] font-bold text-xs lg:text-sm shadow-md border-2 border-white">
                      {index + 1}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-[#0A1A3A] mb-3">{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisaProcessTimeline;
