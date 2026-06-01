import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import PopularDestinations from '../components/PopularDestinations';
import VisaTypes from '../components/VisaTypes';
import RequiredDocuments from '../components/RequiredDocuments';
import ProcessSection from '../components/ProcessSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

const LOGO_PATH = '/tds_logo_1778776005256.png';
const HERO_BG_PATH = '/sg_skyline_hero_1778777651236.png';
const ABOUT_IMG_PATH = '/sg_landmark_about_1778777677078.png';

const HomePage = () => {
  const homeFaqs = [
    {
      question: "What is the average processing time for a visa?",
      answer: "Processing times vary significantly by destination and visa type. Standard tourist visas often take 10-15 business days, while e-Visas can be approved in 1-3 days. We also offer express and urgent processing services for many countries."
    },
    {
      question: "What are the standard required documents?",
      answer: "Generally, you will need a valid passport (with at least 6 months validity), recent passport-sized photographs, proof of financial means (bank statements), travel itinerary, and accommodation details. Specific requirements will be provided based on your destination."
    },
    {
      question: "What is your refund policy if a visa is rejected?",
      answer: "Our consultancy fees are non-refundable as they cover the time and expertise used to prepare and submit your application. However, embassy fees are subject to the specific embassy's refund policy, which in most cases is also non-refundable."
    },
    {
      question: "Do you provide urgent visa support?",
      answer: "Yes, we offer premium expedited processing for emergency travel. This is subject to the respective embassy's express service availability. Additional urgency fees will apply."
    },
    {
      question: "Do you handle corporate applications and bulk processing?",
      answer: "Absolutely. We specialize in corporate travel solutions and offer dedicated account managers for enterprises requiring high-volume visa processing, work permits, and long-term immigration assistance."
    }
  ];

  return (
    <main>
      <Hero logoPath={LOGO_PATH} bgPath={HERO_BG_PATH} />
      <About aboutImgPath={ABOUT_IMG_PATH} />
      <Services />
      <PopularDestinations />
      
      {/* Visa Guide Section Block */}
      <div id="visa-guide" className="bg-[#0A1A3A] pt-24 pb-12 text-center border-b border-white/10">
        <h4 className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] mb-4 text-sm">Comprehensive Information</h4>
        <h2 className="text-lg md:text-2xl font-bold text-white tracking-tight">Visa <span className="text-[#D4AF37] font-['Playfair_Display'] italic">Guide</span> Overview</h2>
        <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">Explore visa categories, document checklists, and everything you need to know before applying.</p>
      </div>
      <VisaTypes />
      <RequiredDocuments />
      
      <ProcessSection />
      <Testimonials />
      <FAQ faqs={homeFaqs} />
      <Contact />
    </main>
  );
};

export default HomePage;
