import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight,
  Plane,
  Briefcase,
  HardHat,
  GraduationCap,
  Stethoscope,
  RefreshCcw,
  Book,
  Globe,
  Landmark,
  Building2,
  ShieldPlus,
  Users
} from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="group relative bg-white p-8 rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(10,26,58,0.08)] transition-all duration-500 overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-bl-full -z-0 opacity-50 group-hover:scale-110 transition-transform duration-500" />
    
    <div className="relative z-10">
      <div className="w-16 h-16 bg-[#0A1A3A]/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#0A1A3A] transition-colors duration-500">
        <Icon className="text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors duration-500" size={32} />
      </div>
      
      <h3 className="text-2xl font-bold text-[#0A1A3A] mb-4 font-['Playfair_Display']">{title}</h3>
      <p className="text-gray-500 text-sm mb-8 leading-relaxed">
        {description}
      </p>
      
      <Link to="/services" className="inline-block">
        <div className="flex items-center text-sm font-bold text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors">
          Learn More <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" size={16} />
        </div>
      </Link>
    </div>
  </motion.div>
);

const Services = () => {
  const services = [
    { icon: Plane, title: 'Tourist Visa', description: 'Expert management of tourist visa applications for leisure travel and short vacations worldwide.', delay: 0.1 },
    { icon: Briefcase, title: 'Business Visa', description: 'Specialized documentation for corporate travelers, business delegations, and meetings.', delay: 0.2 },
    { icon: HardHat, title: 'Work Visa', description: 'Long-term visa assistance for individuals seeking employment or sponsored abroad.', delay: 0.3 },
    { icon: GraduationCap, title: 'Student Visa', description: 'Comprehensive support for students enrolling in recognized educational institutions overseas.', delay: 0.4 },
    { icon: Stethoscope, title: 'Medical Visa', description: 'Expedited processing for individuals traveling abroad for medical treatment or surgery.', delay: 0.5 },
    { icon: RefreshCcw, title: 'Transit Visa', description: 'Fast processing for visas required when passing through a country en route to a final destination.', delay: 0.6 },
    { icon: Book, title: 'Passport Renewal', description: 'Comprehensive support for fast passport renewals, new applications, and express services.', delay: 0.1 },
    { icon: Globe, title: 'Immigration Assistance', description: 'Professional guidance on immigration policies, long-term residency paths, and work permits.', delay: 0.2 },
    { icon: Landmark, title: 'Embassy Documentation', description: 'Authentication, legalization, and apostille services handling all embassy-level documents.', delay: 0.3 },
    { icon: Building2, title: 'Corporate Travel Solutions', description: 'Dedicated travel management and compliance solutions for enterprises with high-volume needs.', delay: 0.4 },
    { icon: ShieldPlus, title: 'Travel Insurance', description: 'Comprehensive medical coverage, international insurance plans, and travel protection services.', delay: 0.5 },
    { icon: Users, title: 'PR Consultation', description: 'Expert advice and application filing for Permanent Residency in various countries.', delay: 0.6 },
  ];

  return (
    <section id="services" className="py-24 bg-[#FAFAFA] relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-white rounded-b-[4rem] border-b border-gray-100" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Premium Solutions
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl lg:text-lg font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Our Core <span className="text-[#D4AF37]">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            Comprehensive travel documentation and compliance services designed for enterprises and global professionals.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
