import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#0A1A3A] pt-16 md:pt-24 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 md:mb-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6 inline-block">
              <img src="/logo.png" alt="TDS PTE. LTD." className="h-12 w-auto object-contain bg-white/90 px-4 py-2 rounded-xl shadow-lg" />
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Singapore's newest premium travel documentation consultancy. Founded in 2026 with a mission to make global mobility faster, simpler, and more transparent for individuals and enterprises.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:bg-white/10 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:bg-white/10 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:bg-white/10 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:bg-white/10 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Visa Guide', 'Countries', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors flex items-center group">
                    <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-white/60 text-sm">
                <MapPin className="text-[#D4AF37] mr-3 shrink-0" size={20} />
                <span>1 Raffles Place, #44-01<br />One Raffles Place Tower 1<br />Singapore 048616</span>
              </li>
              <li className="flex items-center text-white/60 text-sm">
                <Phone className="text-[#D4AF37] mr-3 shrink-0" size={20} />
                <span>+65 6534 2211</span>
              </li>
              <li className="flex items-center text-white/60 text-sm">
                <Mail className="text-[#D4AF37] mr-3 shrink-0" size={20} />
                <span>info@traveldocs.com.sg</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Subscribe for the latest travel updates, visa policy changes, and exclusive corporate offers.</p>
            <form action="https://formsubmit.co/support@tdspte.com" method="POST" className="flex flex-col space-y-3">
              <input type="hidden" name="_subject" value="New Newsletter Subscription!" />
              <input type="hidden" name="_captcha" value="false" />
              <input 
                type="email" 
                name="Email"
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                required
              />
              <button 
                type="submit"
                className="bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold rounded-xl px-4 py-3 text-sm transition-all flex items-center justify-center shadow-lg shadow-[#D4AF37]/20"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Visa Disclaimer */}
        <div className="mb-5 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white/40 text-[11px] leading-relaxed">
          <strong className="text-white/50">Disclaimer:</strong> Visa approval decisions are subject to embassy and immigration authority regulations. Processing times may vary. TDS PTE. LTD. acts as a documentation facilitator and does not guarantee visa approval.
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs gap-4 text-center">
          <p>© {new Date().getFullYear()} Travel Document Services Pte. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
