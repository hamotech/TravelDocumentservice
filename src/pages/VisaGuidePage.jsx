import React from 'react';
import VisaGuideHero from '../components/VisaGuideHero';
import PopularDestinations from '../components/PopularDestinations';
import VisaProcessTimeline from '../components/VisaProcessTimeline';
import RequiredDocuments from '../components/RequiredDocuments';
import VisaTypes from '../components/VisaTypes';
import CountryRequirementsTable from '../components/CountryRequirementsTable';
import TravelTips from '../components/TravelTips';
import FAQ from '../components/FAQ';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';

const VisaGuidePage = () => {
  const visaFaqs = [
    {
      question: "How long does visa processing take?",
      answer: "Processing times vary by destination. E-visas or ETAs often take 1-3 days, while standard embassy visas typically take 10-15 business days. Please refer to our country directory for specific timelines."
    },
    {
      question: "Which countries offer visa-free entry?",
      answer: "Visa-free access depends entirely on your nationality (passport). For example, Singapore passport holders enjoy visa-free or visa-on-arrival access to over 190 destinations worldwide. Use our search tool to check your specific eligibility."
    },
    {
      question: "Can I apply online?",
      answer: "Many countries now offer e-Visas or Electronic Travel Authorizations (eTA) that can be processed entirely online. For countries requiring physical visas, we facilitate document collection and embassy submissions."
    },
    {
      question: "What if my visa gets rejected?",
      answer: "While we maintain a near-perfect success rate due to strict document pre-screening, visa issuance is ultimately at the embassy's discretion. If rejected, we will review the embassy's feedback and assist you in appealing or reapplying."
    },
    {
      question: "Do you provide urgent processing?",
      answer: "Yes, we offer premium expedited processing for many destinations. This depends on whether the respective embassy offers an express service. Additional fees typically apply for urgent handling."
    }
  ];

  return (
    <main>
      <VisaGuideHero />
      <PopularDestinations />
      <VisaProcessTimeline />
      <RequiredDocuments />
      <VisaTypes />
      <CountryRequirementsTable />
      <TravelTips />
      <FAQ faqs={visaFaqs} />
      <Testimonials />
      <FinalCTA />
    </main>
  );
};

export default VisaGuidePage;
