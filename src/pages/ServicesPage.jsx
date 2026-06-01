import React from 'react';
import ServicesHero from '../components/ServicesHero';
import ServicesGrid from '../components/ServicesGrid';
import ProcessSection from '../components/ProcessSection';
import CountriesWeSupport from '../components/CountriesWeSupport';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';

const ServicesPage = () => {
  return (
    <main>
      <ServicesHero />
      <ServicesGrid />
      <ProcessSection />
      <CountriesWeSupport />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
};

export default ServicesPage;
