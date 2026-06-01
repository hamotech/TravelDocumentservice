import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, User } from 'lucide-react';

const dropdownMenus = {
  'Company': [
    { label: 'About Us', href: '/about', desc: 'Our story, mission, and team' },
    { label: 'Corporate Solutions', href: '/corporate', desc: 'Enterprise travel services' },
  ],
  'Visa Solutions': [
    { label: 'Visa Guide', href: '/visa-guide', desc: 'Step-by-step visa requirements' },
    { label: 'Countries', href: '/countries', desc: 'Browse 100+ destinations' },
  ],
  'Documentation': [
    { label: 'Apply Now', href: '/apply', desc: 'Start your application' },
    { label: 'Track Application', href: '/login', desc: 'Monitor your case status' },
  ],
};

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Company', href: '#', hasDropdown: true },
  { name: 'Visa Solutions', href: '#', hasDropdown: true },
  { name: 'Documentation', href: '#', hasDropdown: true },
  { name: 'Countries', href: '/countries' },
  { name: 'Corporate', href: '/corporate' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (name) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (dropdownMenus[name]) setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 z-[999] w-full transition-all duration-300
          ${isScrolled
            ? 'bg-white border-b border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] h-[100px]'
            : 'bg-white border-b border-gray-100 h-[108px]'
          }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 h-full flex items-center justify-between gap-2">

          {/* ── LEFT: LOGO ── */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/logo.png"
              alt="TDS PTE. LTD."
              className="h-16 lg:h-20 xl:h-24 w-auto object-contain transition-all duration-300 group-hover:opacity-90"
            />
          </Link>

          {/* ── CENTER: NAV LINKS ── */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-0 xl:gap-0.5 px-2 xl:px-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              const hasDropdown = link.hasDropdown && dropdownMenus[link.name];

              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    to={link.href}
                    className={`relative flex items-center gap-1 px-2.5 xl:px-3.5 py-2 rounded-lg text-[12px] xl:text-[13.5px] font-medium tracking-[0.01em] transition-all duration-200 whitespace-nowrap group
                      ${isActive
                        ? 'text-blue-700 bg-blue-50'
                        : 'text-gray-600 hover:text-blue-700 hover:bg-blue-50'
                      }`}
                  >
                    {link.name}
                    {hasDropdown && (
                      <ChevronDown
                        size={13}
                        className={`text-gray-400 transition-transform duration-200 ${activeDropdown === link.name ? 'rotate-180' : ''}`}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-blue-600 rounded-full"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {hasDropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        onMouseEnter={() => handleMouseEnter(link.name)}
                        onMouseLeave={handleMouseLeave}
                        className="absolute top-full left-0 mt-1 w-60 bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.10)] p-2 z-50"
                      >
                        {dropdownMenus[link.name].map((item) => (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="flex flex-col px-3.5 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
                          >
                            <span className="text-[13.5px] font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">{item.label}</span>
                            <span className="text-[11.5px] text-gray-400 mt-0.5">{item.desc}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* ── RIGHT: ACTION BUTTONS ── */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            <Link to="/login">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full border border-gray-200 text-[12px] xl:text-[13.5px] font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                <User size={15} strokeWidth={2} />
                Login
              </motion.div>
            </Link>

            <Link to="/signup">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full border border-blue-200 bg-blue-50 text-[12px] xl:text-[13.5px] font-semibold text-blue-700 hover:bg-blue-100 transition-all"
              >
                Sign Up
              </motion.div>
            </Link>

            <Link to="/apply">
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1.5 px-4 xl:px-5 py-2 xl:py-2.5 rounded-full text-[12px] xl:text-[13.5px] font-semibold text-white bg-gradient-to-r from-blue-700 to-blue-500 shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] hover:from-blue-800 hover:to-blue-600 transition-all"
              >
                Apply Now
                <ArrowRight size={14} />
              </motion.div>
            </Link>
          </div>

          {/* ── MOBILE HAMBURGER ── */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={2} />
          </button>
        </div>
      </nav>

      {/* ══════════════ MOBILE FULL-SCREEN DRAWER ══════════════ */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[998] bg-black/30 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-[999] w-[320px] max-w-full bg-white shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 h-[72px] border-b border-gray-100 shrink-0">
                <img src="/logo.png" alt="TDS PTE. LTD." className="h-20 w-auto object-contain" />
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  <X size={22} strokeWidth={2} />
                </motion.button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto px-4 py-6">
                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        to={link.href === '#' ? '/' : link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between w-full px-4 py-3.5 rounded-xl text-[15px] font-medium transition-colors
                          ${location.pathname === link.href
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                      >
                        {link.name}
                        {link.hasDropdown && dropdownMenus[link.name] && (
                          <div className="flex flex-col gap-1 ml-4">
                            {dropdownMenus[link.name].map((sub) => null)}
                          </div>
                        )}
                      </Link>
                      {/* Mobile Sub-links */}
                      {link.hasDropdown && dropdownMenus[link.name] && (
                        <div className="ml-4 mt-0.5 space-y-0.5">
                          {dropdownMenus[link.name].map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13.5px] text-gray-500 hover:text-blue-600 hover:bg-blue-50/60 transition-colors"
                            >
                              <span className="w-1 h-1 rounded-full bg-gray-300 shrink-0" />
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Drawer Bottom Buttons */}
              <div className="px-4 py-6 border-t border-gray-100 space-y-3 shrink-0">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-gray-200 text-[14px] font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <User size={16} />
                  Login to Portal
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-blue-200 bg-blue-50 text-[14px] font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  Create Account
                </Link>
                <Link
                  to="/apply"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-[14px] font-semibold text-white bg-gradient-to-r from-blue-700 to-blue-500 shadow-[0_4px_14px_rgba(37,99,235,0.3)] transition-all"
                >
                  Apply Now
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
