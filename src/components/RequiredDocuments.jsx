import React from 'react';
import { motion } from 'framer-motion';
import { Book, Camera, Landmark, Map, BedDouble, MailOpen, Briefcase, Ticket } from 'lucide-react';

const DocumentCard = ({ icon: Icon, title, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white border border-gray-100 rounded-2xl p-6 flex items-center space-x-4 shadow-sm hover:shadow-lg hover:border-[#D4AF37]/50 transition-all duration-300 group"
  >
    <div className="w-14 h-14 bg-[#0A1A3A]/5 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#0A1A3A] transition-colors duration-300">
      <Icon className="text-[#0A1A3A] group-hover:text-[#D4AF37] transition-colors duration-300" size={24} />
    </div>
    <span className="font-bold text-[#0A1A3A] text-lg">{title}</span>
  </motion.div>
);

const RequiredDocuments = () => {
  const documents = [
    { icon: Book, title: 'Passport Copy', delay: 0.1 },
    { icon: Camera, title: 'Passport Size Photos', delay: 0.2 },
    { icon: Landmark, title: 'Bank Statements', delay: 0.3 },
    { icon: Map, title: 'Travel Itinerary', delay: 0.4 },
    { icon: BedDouble, title: 'Hotel Booking', delay: 0.5 },
    { icon: MailOpen, title: 'Invitation Letter', delay: 0.6 },
    { icon: Briefcase, title: 'Employment Docs', delay: 0.7 },
    { icon: Ticket, title: 'Flight Tickets', delay: 0.8 },
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
          >
            Checklist
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl font-bold mb-6 text-[#0A1A3A] tracking-tight"
          >
            Standard <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Required Documents</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            While specific requirements vary by destination and visa type, these are the most commonly requested documents for international travel.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {documents.map((doc, index) => (
            <DocumentCard key={index} {...doc} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RequiredDocuments;
