import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="mb-6">
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-8 rounded-[2rem] transition-all duration-500 text-left ${isOpen ? 'bg-[#0A1A3A] text-white shadow-2xl shadow-[#0A1A3A]/20' : 'bg-gray-50 text-[#0A1A3A] hover:bg-gray-100'}`}
    >
      <span className="font-bold text-xl font-['Playfair_Display']">{question}</span>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-[#D4AF37] text-[#0A1A3A] rotate-180' : 'bg-[#0A1A3A]/5 text-[#0A1A3A]'}`}>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <div className="p-10 text-gray-500 bg-white border-x border-b border-gray-50 rounded-b-[2.5rem] -mt-4 shadow-xl">
            <p className="leading-relaxed text-lg">{answer}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const defaultFaqs = [
  {
    question: "How long does visa processing take?",
    answer: "Processing times vary significantly depending on the destination and visa type. Standard processing usually ranges from 5 to 15 business days. For urgent matters, we offer express processing that can be completed in as little as 24-48 hours."
  },
  {
    question: "Which countries do you support?",
    answer: "We support visa and travel documentation for over 150 countries worldwide, including all major destinations like the United States, United Kingdom, Canada, Australia, China, Japan, UAE, Schengen countries, and more."
  },
  {
    question: "Can businesses apply for bulk processing?",
    answer: "Yes, we offer dedicated corporate accounts for organizations with high-volume travel needs, providing priority bulk processing, a dedicated account manager, and customized reporting."
  },
  {
    question: "Do you provide urgent travel services?",
    answer: "Absolutely. We offer premium expedited services for urgent visa applications, emergency passport renewals, and last-minute document legalizations."
  },
  {
    question: "What documents are required?",
    answer: "Required documents vary by service and destination. Generally, you will need a valid passport (minimum 6 months validity), recent photographs, and relevant supporting documents like invitation letters or flight itineraries. We provide detailed checklists for every application."
  }
];

const FAQ = ({ faqs = defaultFaqs }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-32 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
             <div className="w-16 h-16 bg-[#0A1A3A]/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="text-[#0A1A3A]" size={32} />
             </div>
             <motion.h4
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm"
             >
                Got Questions?
             </motion.h4>
             <h2 className="text-lg md:text-2xl lg:text-lg font-bold text-[#0A1A3A] tracking-tight mb-6">Frequently Asked <span className="text-[#D4AF37]">Questions</span></h2>
             <p className="text-gray-500 mt-6 font-medium text-lg">Everything you need to know about our document services and processing.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem 
                key={index} 
                {...faq} 
                isOpen={openIndex === index} 
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
