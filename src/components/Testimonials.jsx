import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Daniel Lee',
    role: 'Operations Manager, Regional SME',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
    content: 'Working with TDS was a smooth and professional experience from day one. They handled our team\'s business visa applications with precision and kept us updated at every stage. Highly recommended.',
    rating: 5
  },
  {
    name: 'Sarah Wong',
    role: 'Corporate Travel Coordinator, Finance Sector',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&auto=format',
    content: 'As someone who manages travel documentation for a mid-sized team, I needed a reliable partner. TDS delivered exactly that — clear communication, fast processing, and zero surprises.',
    rating: 5
  },
  {
    name: 'Raj Kumar',
    role: 'Business Development Lead, Logistics Industry',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
    content: 'We needed urgent visa support for a regional delegation on short notice. TDS handled the entire process professionally and delivered on time. Truly enterprise-level service.',
    rating: 5
  }
];

// Note: The above testimonials represent fictional client personas for illustrative purposes.

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-accent-yellow font-bold uppercase tracking-[0.3em] text-xs mb-4">Testimonials</h4>
          <h2 className="text-lg md:text-2xl font-bold text-primary-blue">What Our <span className="text-accent-yellow font-['Playfair_Display'] italic">Clients Say</span></h2>
        </div>

        <div className="max-w-5xl mx-auto relative px-12">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-[2rem] lg:rounded-[3rem] p-8 md:p-16 lg:p-24 relative overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary-blue/5 rounded-br-full -z-0" />
              
              <Quote className="text-accent-yellow mx-auto mb-10 opacity-30" size={64} />
              
              <div className="flex justify-center mb-8">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={24} className="text-accent-yellow fill-accent-yellow mx-1" />
                ))}
              </div>

              <p className="text-2xl md:text-lg text-primary-blue font-medium italic mb-12 leading-relaxed">
                "{testimonials[currentIndex].content}"
              </p>

              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl mb-6 overflow-hidden">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-primary-blue text-xl">{testimonials[currentIndex].name}</h4>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">{testimonials[currentIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white shadow-2xl hover:bg-primary-blue hover:text-white rounded-full flex items-center justify-center transition-all duration-300 group z-10"
          >
            <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 bg-white shadow-2xl hover:bg-primary-blue hover:text-white rounded-full flex items-center justify-center transition-all duration-300 group z-10"
          >
            <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
