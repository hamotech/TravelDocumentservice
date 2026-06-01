import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import VisaGuidePage from './pages/VisaGuidePage';
import CountriesPage from './pages/CountriesPage';
import CorporatePage from './pages/CorporatePage';
import LoginPage from './pages/LoginPage';
import ContactPage from './pages/ContactPage';
import ApplyNowPage from './pages/ApplyNowPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import SupportWidget from './components/SupportWidget';
import CookieBanner from './components/CookieBanner';

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
    className="fixed inset-0 z-[100] bg-primary-blue flex flex-col items-center justify-center"
  >
    <motion.div
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }}
      transition={{ duration: 2, repeat: Infinity }}
      className="w-16 h-16 border-4 border-accent-yellow border-t-transparent rounded-full mb-6"
    />
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      <div className="mb-4 inline-block">
        <img src="/logo.png" alt="TDS PTE. LTD." className="h-10 w-auto object-contain bg-white/90 px-3 py-1.5 rounded-lg shadow-xl mx-auto" />
      </div>
      <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase">
        Singapore's Trusted Partner
      </p>
    </motion.div>
  </motion.div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden selection:bg-accent-yellow selection:text-primary-blue">
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/visa-guide" element={<VisaGuidePage />} />
            <Route path="/countries" element={<CountriesPage />} />
            <Route path="/corporate" element={<CorporatePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/apply" element={<ApplyNowPage />} />
          </Routes>
          <Footer />
          <SupportWidget />
          <CookieBanner />
        </>
      )}
    </div>
  );
}

export default App;
