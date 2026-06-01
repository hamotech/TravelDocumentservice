import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Globe, ChevronDown, CheckCircle2, 
  ArrowRight, Plane, Building, Briefcase, FileText, 
  ShieldCheck, Clock, Users, HelpCircle, Plus, Minus,
  FileCheck, BookOpen
} from 'lucide-react';

const COUNTRIES = [
  { name: 'United States', region: 'North America', code: 'US', processing: '5-7 Days', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=600' },
  { name: 'United Kingdom', region: 'Europe', code: 'GB', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1513635269975-5969336cd100?auto=format&fit=crop&q=80&w=600' },
  { name: 'Canada', region: 'North America', code: 'CA', processing: '15-20 Days', img: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=600' },
  { name: 'Australia', region: 'Oceania', code: 'AU', processing: '10-14 Days', img: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=600' },
  { name: 'Singapore', region: 'Asia', code: 'SG', processing: '3-5 Days', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=600' },
  { name: 'UAE', region: 'Middle East', code: 'AE', processing: '2-4 Days', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=600' },
  { name: 'Germany', region: 'Europe', code: 'DE', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=600' },
  { name: 'France', region: 'Europe', code: 'FR', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600' },
  { name: 'Japan', region: 'Asia', code: 'JP', processing: '5-7 Days', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600' },
  { name: 'South Korea', region: 'Asia', code: 'KR', processing: '5-7 Days', img: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&q=80&w=600' },
  { name: 'Malaysia', region: 'Asia', code: 'MY', processing: '3-5 Days', img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=600' },
  { name: 'India', region: 'Asia', code: 'IN', processing: '3-5 Days', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600' },
  { name: 'China', region: 'Asia', code: 'CN', processing: '4-6 Days', img: 'https://images.unsplash.com/photo-1508804185872-4161a03e6bd1?auto=format&fit=crop&q=80&w=600' },
  { name: 'Italy', region: 'Europe', code: 'IT', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1516483638261-f408ba7e6cd4?auto=format&fit=crop&q=80&w=600' },
  { name: 'Switzerland', region: 'Europe', code: 'CH', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=600' },
  { name: 'Netherlands', region: 'Europe', code: 'NL', processing: '10-15 Days', img: 'https://images.unsplash.com/photo-1468436385273-8abca6dfd8d3?auto=format&fit=crop&q=80&w=600' },
];

const FAQS = [
  { q: "Which countries are supported?", a: "We support over 120+ global destinations including the USA, UK, Schengen area, Australia, and major Asian hubs." },
  { q: "How long does visa processing take?", a: "Processing times vary by destination. Standard processing is usually 5-15 days, while express processing can be done in 48 hours for supported countries." },
  { q: "Do you support urgent visas?", a: "Yes, our priority fast-track service expedites your application for urgent business and emergency travel." },
  { q: "Can companies apply in bulk?", a: "Absolutely. Our enterprise dashboard allows HR and mobility teams to track and manage multiple employee applications seamlessly." },
  { q: "What documents are required?", a: "Requirements vary by country and visa type, but standard requirements include a passport with 6 months validity, photos, and proof of purpose. Detailed lists are provided upon application." }
];

const QUICK_TAGS = ['USA', 'UK', 'Canada', 'Singapore', 'UAE', 'Australia', 'Japan'];

const CountriesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  const filteredCountries = COUNTRIES.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#0A1A3A] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A3A]/80 via-[#0A1A3A]/90 to-[#0A1A3A]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-6 shadow-xl">
              <Globe className="text-[#D4AF37]" size={16} />
              <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Global Coverage</span>
            </div>
            <h1 className="text-lg lg:text-lg font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Explore Supported <br /> <span className="text-[#D4AF37]">Countries</span> Worldwide
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed font-light">
              Fast and reliable visa processing, travel documentation, and immigration assistance across major global destinations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold px-8 py-3.5 rounded-full transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-1">
                Start Application
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-full transition-all backdrop-blur-sm">
                Explore Countries
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative h-[400px] hidden lg:block">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/20 to-[#D4AF37]/10 rounded-full blur-3xl mix-blend-screen" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Globe className="text-white/10 w-full h-full" strokeWidth={0.5} />
            </div>
            {/* Floating Elements */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center"><CheckCircle2 className="text-green-400" size={20} /></div>
                <div>
                  <p className="text-white text-sm font-bold">Visa Approved</p>
                  <p className="text-white/50 text-xs">Singapore • 3 Days</p>
                </div>
              </div>
            </motion.div>
            <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center"><Plane className="text-blue-400" size={20} /></div>
                <div>
                  <p className="text-white text-sm font-bold">Flight Ready</p>
                  <p className="text-white/50 text-xs">USA • Business Visa</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. SEARCH & FILTER SECTION (Sticky) */}
      <div className="sticky top-[80px] z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search destinations..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all shadow-inner text-gray-800 font-medium"
              />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-48">
                <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-full px-5 py-3.5 text-gray-600 font-medium focus:outline-none focus:ring-2 focus:ring-[#0A1A3A] cursor-pointer">
                  <option>All Regions</option>
                  <option>Asia</option>
                  <option>Europe</option>
                  <option>North America</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              </div>
              <div className="relative flex-1 md:w-48">
                <select className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-full px-5 py-3.5 text-gray-600 font-medium focus:outline-none focus:ring-2 focus:ring-[#0A1A3A] cursor-pointer">
                  <option>Visa Type</option>
                  <option>Tourist</option>
                  <option>Business</option>
                  <option>Work</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap mr-2">Quick Tags:</span>
            {QUICK_TAGS.map(tag => (
              <button key={tag} onClick={() => setSearchTerm(tag)} className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-full transition-colors whitespace-nowrap">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. FEATURED DESTINATIONS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-base font-bold text-[#0A1A3A] mb-10">Featured Destinations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COUNTRIES.slice(0, 4).map((country, idx) => (
              <motion.div key={country.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} viewport={{ once: true }} className="group relative rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 cursor-pointer h-72">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${country.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A3A] via-[#0A1A3A]/50 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-bold text-white mb-1">{country.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/80 text-sm">{country.processing}</p>
                    <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowRight size={16} className="text-[#0A1A3A]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COUNTRIES GRID SECTION */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-base font-bold text-[#0A1A3A] mb-2">All Supported Countries</h2>
              <p className="text-gray-500">Comprehensive visa support for {filteredCountries.length} destinations.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCountries.map((country, idx) => (
              <motion.div key={country.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: (idx % 4) * 0.05 }} viewport={{ once: true }} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(10,26,58,0.08)] transition-all duration-300 group relative">
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#D4AF37]/30 rounded-3xl transition-colors pointer-events-none" />
                
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-200 shadow-sm shrink-0">
                    <img src={`https://flagcdn.com/w80/${country.code.toLowerCase()}.png`} alt={country.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="bg-gray-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full">{country.region}</span>
                </div>
                
                <h3 className="text-xl font-bold text-[#0A1A3A] mb-4 group-hover:text-[#D4AF37] transition-colors">{country.name}</h3>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={16} className="mr-2 text-gray-400" />
                    <span>Processing: <span className="font-semibold">{country.processing}</span></span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Briefcase size={16} className="mr-2 text-gray-400" />
                    <span>Business & Tourist Visa</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Building size={16} className="mr-2 text-gray-400" />
                    <span>Immigration Support</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button className="text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 py-2.5 rounded-xl transition-colors">Requirements</button>
                  <button className="text-xs font-bold text-[#0A1A3A] bg-[#D4AF37]/20 hover:bg-[#D4AF37] hover:text-white py-2.5 rounded-xl transition-colors">Apply Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS TIMELINE */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-base font-bold text-[#0A1A3A] mb-4">Streamlined Process</h2>
            <p className="text-gray-500">Our enterprise-grade processing ensures speed, compliance, and absolute security.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-gray-100 via-[#D4AF37]/50 to-gray-100" />
            
            {[
              { icon: MapPin, title: "Select Destination", desc: "Choose your country and visa type" },
              { icon: FileText, title: "Submit Documents", desc: "Secure digital document upload" },
              { icon: ShieldCheck, title: "Verification", desc: "Expert compliance checking" },
              { icon: Plane, title: "Approval & Travel", desc: "Receive visa and travel safely" }
            ].map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 mx-auto bg-white border-4 border-gray-50 shadow-xl rounded-full flex items-center justify-center mb-6 relative z-10">
                  <step.icon className="text-[#0A1A3A]" size={24} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#D4AF37] text-[#0A1A3A] text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">{i + 1}</div>
                </div>
                <h3 className="text-lg font-bold text-[#0A1A3A] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GLOBAL SERVICES SECTION */}
      <section className="py-24 bg-[#0A1A3A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-base lg:text-xl font-bold text-white mb-4">Comprehensive Global Services</h2>
              <p className="text-white/60 text-lg font-light">From individual tourist visas to complex corporate relocations, we handle global mobility end-to-end.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Visa Processing", icon: FileCheck, desc: "End-to-end processing for tourist, business, and transit visas." },
              { title: "Immigration Assistance", icon: Globe, desc: "PR consultation, work permits, and residency guidance." },
              { title: "Passport Support", icon: BookOpen, desc: "Renewals, lost passport recovery, and fast-track services." },
              { title: "Embassy Documentation", icon: Building, desc: "Legalization, notary services, and invitation letters." },
              { title: "Corporate Travel", icon: Briefcase, desc: "Bulk processing for enterprise teams and executives." },
              { title: "Priority Processing", icon: Clock, desc: "Same-day appointments and urgent 48-hour approvals." }
            ].map((srv, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[2rem] p-8 group transition-all hover:bg-white/10">
                <div className="w-14 h-14 bg-[#D4AF37]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <srv.icon className="text-[#D4AF37]" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{srv.title}</h3>
                <p className="text-white/60 leading-relaxed mb-6">{srv.desc}</p>
                <div className="flex items-center text-[#D4AF37] font-bold text-sm group-hover:translate-x-2 transition-transform cursor-pointer">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-base font-bold text-[#0A1A3A] text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/50">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white focus:outline-none"
                >
                  <span className="font-bold text-gray-900 pr-8">{faq.q}</span>
                  {activeFaq === idx ? <Minus className="text-[#D4AF37] shrink-0" size={20} /> : <Plus className="text-gray-400 shrink-0" size={20} />}
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-gray-50">
                      <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A3A] to-[#16306B]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-lg md:text-2xl font-bold text-white mb-6">Start Your International Journey Today</h2>
          <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">Trusted by global travelers and enterprises for secure and reliable travel documentation solutions.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold px-10 py-4 rounded-full shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all transform hover:-translate-y-1 text-lg">
              Apply Now
            </button>
            <button className="bg-white/10 hover:bg-white/20 border-2 border-white/20 text-white font-bold px-10 py-4 rounded-full transition-all text-lg backdrop-blur-sm">
              Contact Experts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CountriesPage;
