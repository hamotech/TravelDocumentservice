import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Book, 
  Briefcase, 
  Landmark, 
  Globe2, 
  ShieldPlus,
  CheckCircle2
} from 'lucide-react';

const ServiceDetailCard = ({ icon: Icon, title, items, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,26,58,0.08)] transition-all duration-500 group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-bl-full -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10">
      <div className="w-20 h-20 bg-gradient-to-br from-[#0A1A3A] to-[#0F2A5A] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#0A1A3A]/20 group-hover:scale-110 transition-transform duration-500">
        <Icon className="text-[#D4AF37]" size={36} />
      </div>
      
      <h3 className="text-base font-bold text-[#0A1A3A] mb-6 font-['Playfair_Display']">{title}</h3>
      
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle2 className="text-[#D4AF37] mr-3 shrink-0 mt-0.5" size={20} />
            <span className="text-gray-600 font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const ServicesGrid = () => {
  const services = [
    {
      icon: FileText,
      title: 'Visa Processing Services',
      items: [
        'Tourist Visa',
        'Business Visa',
        'Work Visa',
        'Student Visa',
        'Transit Visa',
        'Medical Visa'
      ],
      delay: 0.1
    },
    {
      icon: Book,
      title: 'Passport Services',
      items: [
        'Passport Renewal',
        'New Passport Assistance',
        'Lost Passport Support',
        'Urgent Passport Services'
      ],
      delay: 0.2
    },
    {
      icon: Briefcase,
      title: 'Corporate Travel Solutions',
      items: [
        'Employee Travel Documentation',
        'Business Delegation Support',
        'International Travel Coordination',
        'Enterprise Travel Assistance'
      ],
      delay: 0.3
    },
    {
      icon: Landmark,
      title: 'Embassy Documentation',
      items: [
        'Document Attestation',
        'Embassy Legalization',
        'Invitation Letters',
        'Verification Services'
      ],
      delay: 0.4
    },
    {
      icon: Globe2,
      title: 'Immigration Assistance',
      items: [
        'PR Consultation',
        'Immigration Filing',
        'Country Eligibility Guidance',
        'Relocation Support'
      ],
      delay: 0.5
    },
    {
      icon: ShieldPlus,
      title: 'Travel Insurance Support',
      items: [
        'Medical Coverage',
        'International Insurance Plans',
        'Travel Protection Services'
      ],
      delay: 0.6
    }
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <ServiceDetailCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
