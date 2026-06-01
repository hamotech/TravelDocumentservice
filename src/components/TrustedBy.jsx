import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark, Briefcase, Building, Globe } from 'lucide-react';

const companies = [
  { name: 'Global Tech Corp', icon: Globe },
  { name: 'Standard Financial', icon: Landmark },
  { name: 'Enterprise Solutions', icon: Building2 },
  { name: 'Worldwide Partners', icon: Briefcase },
  { name: 'Apex Industries', icon: Building },
];

const TrustedBy = () => {
  return (
    <section className="py-12 bg-gray-50 border-b border-gray-100">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
          Trusted by Singapore's Leading Enterprises
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-60 grayscale">
          {companies.map((company, index) => {
            const Icon = company.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-2 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <Icon size={28} className="text-[#0A1A3A]" />
                <span className="text-lg font-bold text-[#0A1A3A]">{company.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
