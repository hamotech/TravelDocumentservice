import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, CheckCircle2, Shield } from 'lucide-react';

const COOKIE_KEY = 'tds_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) {
      setTimeout(() => setVisible(true), 1200);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, 'accepted');
    setAccepted(true);
    setTimeout(() => setVisible(false), 800);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_KEY, 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[9998] p-4 sm:p-6"
        >
          <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-[0_-4px_40px_rgba(0,0,0,0.10)] p-5 sm:p-6">
            {accepted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 text-green-700"
              >
                <CheckCircle2 size={20} />
                <p className="text-sm font-semibold">Preferences saved. Thank you!</p>
              </motion.div>
            ) : (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                    <Cookie className="text-blue-600" size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800 mb-1">We use cookies</p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      We use cookies and similar technologies to improve your experience, analyse site performance, and provide relevant content.
                      By continuing, you agree to our{' '}
                      <a href="/cookie-policy" className="text-blue-600 hover:underline font-semibold">Cookie Policy</a>,{' '}
                      <a href="/privacy-policy" className="text-blue-600 hover:underline font-semibold">Privacy Policy</a>, and{' '}
                      <a href="/terms" className="text-blue-600 hover:underline font-semibold">Terms of Service</a>.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={handleDecline}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-full border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Decline
                  </button>
                  <button
                    onClick={handleAccept}
                    className="flex-1 sm:flex-none px-5 py-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white text-xs font-bold hover:from-blue-800 hover:to-blue-600 transition-all shadow-[0_4px_14px_rgba(37,99,235,0.3)]"
                  >
                    Accept All
                  </button>
                </div>
                <button
                  onClick={handleDecline}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 sm:relative sm:top-auto sm:right-auto hidden sm:flex"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
