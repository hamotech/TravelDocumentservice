import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, ArrowRight } from 'lucide-react';

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate email submission
    alert('Contact request sent successfully!');
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans overflow-hidden pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-[120px] pb-16 bg-[#0A1A3A] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A3A]/80 via-[#0A1A3A]/90 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-6">
              <Mail className="text-[#D4AF37]" size={16} />
              <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Contact Us</span>
            </div>
            <h1 className="text-2xl sm:text-lg lg:text-2xl font-bold text-white mb-5 leading-tight">
              Let’s Discuss Your <span className="text-[#D4AF37]">Global Travel</span> Needs
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-8">
              Connect with our visa and immigration experts for enterprise travel solutions, documentation support, and priority processing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition-all text-sm">
                Schedule Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* 2. CONTACT INFO CARDS */}
          <div className="lg:col-span-1 space-y-4">
            {[
              { icon: MapPin, title: 'Singapore Office', desc: '123 Ocean Way, #10-01 Marina Bay Financial Centre, Singapore 018981' },
              { icon: Mail, title: 'Email Support', desc: 'Enterprise: support@tdspte.com\nGeneral: info@tdspte.com' },
              { icon: Phone, title: 'Phone Support', desc: '+65 6123 4567\n+65 8123 4567 (24/7 VIP)' },
              { icon: Clock, title: 'Business Hours', desc: 'Monday - Friday: 9AM - 6PM SGT\nSaturday: 9AM - 1PM SGT' }
            ].map((info, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-all flex items-start gap-4 group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#0A1A3A] transition-colors">
                  <info.icon className="text-blue-600 group-hover:text-[#D4AF37] transition-colors" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0A1A3A] mb-1">{info.title}</h3>
                  <p className="text-xs text-gray-500 whitespace-pre-line leading-relaxed">{info.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3. CONTACT FORM */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
              <h2 className="text-2xl font-bold text-[#0A1A3A] mb-8">Send Us an Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Full Name</label>
                    <input type="text" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Company Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Acme Corp" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Email Address</label>
                    <input type="email" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="name@company.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="+65 9123 4567" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Service Required</label>
                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer">
                      <option>Corporate Visa</option>
                      <option>Tourist Visa</option>
                      <option>Immigration Consulting</option>
                      <option>Document Legalization</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Destination</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="e.g., USA, UK, Singapore" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Message</label>
                  <textarea rows="4" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="Tell us about your requirements..."></textarea>
                </div>

                <button type="submit" className="w-full bg-[#0A1A3A] hover:bg-blue-900 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-xl flex items-center justify-center text-sm uppercase tracking-widest">
                  Send Inquiry <Send size={16} className="ml-2" />
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>

      {/* 4. MAP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 md:mt-20">
        <div className="rounded-[2rem] overflow-hidden border border-gray-200 shadow-sm h-[400px] relative bg-gray-100 flex items-center justify-center group">
          {/* Real implementation would use Google Maps iframe here */}
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=1.2833,103.8167&zoom=13&size=1200x400&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x333333&style=feature:water|element:geometry|color:0xc8d7d4&key=YOUR_API_KEY_HERE')] bg-cover bg-center opacity-50 grayscale transition-all duration-500 group-hover:grayscale-0"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-[#0A1A3A] rounded-full flex items-center justify-center shadow-xl mb-4 animate-bounce">
              <MapPin className="text-[#D4AF37]" size={32} />
            </div>
            <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white">
              <p className="font-bold text-[#0A1A3A]">TDS PTE. LTD. Headquarters</p>
              <p className="text-xs text-gray-500 text-center">Marina Bay, Singapore</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
