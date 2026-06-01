import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building, Users, ShieldCheck, Clock, CheckCircle2, 
  ArrowRight, Globe, BarChart3, Lock, Zap, Minus, Plus, 
  FileText, Briefcase, Mail
} from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast-Track Processing',
    desc: 'Bypass standard queues with our dedicated enterprise processing channels and same-day priority handling.'
  },
  {
    icon: Users,
    title: 'Bulk Management',
    desc: 'Seamlessly submit, track, and manage hundreds of employee visa applications simultaneously via our portal.'
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & Security',
    desc: 'Bank-grade encryption and strict adherence to international travel laws to ensure zero compliance risks.'
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    desc: 'Access detailed reporting on visa approval rates, processing times, and global mobility expenditures.'
  },
  {
    icon: Globe,
    title: 'Global API Integration',
    desc: 'Integrate our visa checking and application systems directly into your internal HR or travel platforms.'
  },
  {
    icon: Lock,
    title: 'Dedicated Account Manager',
    desc: 'A dedicated mobility expert assigned exclusively to your enterprise for 24/7 direct communication.'
  }
];

const FAQS = [
  { q: "How do we onboard our company?", a: "Onboarding takes less than 24 hours. Once your corporate account is approved, we provide a dedicated dashboard, custom API keys, and an introductory call with your new account manager." },
  { q: "Is there a limit to bulk applications?", a: "No. Our infrastructure is built to handle enterprise-level volume. Whether you have 10 or 10,000 employees traveling, our bulk processing tools manage it effortlessly." },
  { q: "Can we integrate this with Workday or SAP?", a: "Yes. Our enterprise API allows seamless integration with major HR and travel management systems to automate visa requirement checks during employee deployment." },
  { q: "What is your data security standard?", a: "We employ SOC 2 Type II compliant infrastructure, end-to-end AES-256 encryption, and strict GDPR adherence to ensure all corporate and employee data is fully protected." }
];

const CorporatePage = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-[#0A1A3A] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A3A]/80 via-[#0A1A3A]/90 to-[#0A1A3A]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-6 shadow-xl">
              <Building className="text-[#D4AF37]" size={16} />
              <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Enterprise Solutions</span>
            </div>
            <h1 className="text-lg lg:text-lg font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Global Mobility <br /> Built for <span className="text-[#D4AF37]">Enterprises</span>
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed font-light">
              Streamline your corporate travel with our premium B2B visa platform. Bulk processing, API integrations, and dedicated account management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold px-8 py-3.5 rounded-full transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-1 flex items-center justify-center">
                Partner With Us <ArrowRight size={18} className="ml-2" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-full transition-all backdrop-blur-sm">
                View API Docs
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative hidden lg:block">
            {/* Abstract SaaS Dashboard Graphic */}
            <div className="relative w-full max-w-lg ml-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 to-blue-500/20 blur-3xl rounded-full" />
              <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B38F24] rounded-lg flex items-center justify-center">
                      <BarChart3 className="text-[#0A1A3A]" size={20} />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Corporate Dashboard</div>
                      <div className="text-white/50 text-xs">Live Approval Tracking</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/20">
                    System Active
                  </div>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                          <Users className="text-blue-400" size={14} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">Batch #{800 + i}</div>
                          <div className="text-xs text-white/50">USA Business Visa</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                        <span className="text-xs text-amber-400 font-medium">Processing</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUSTED BY / LOGOS SECTION */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by Global Enterprises</p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-60 grayscale">
            {/* Placeholder enterprise logos using text/lucide since we don't have actual SVG logos */}
            <div className="flex items-center gap-2 text-2xl font-black text-gray-800"><Globe size={32} /> AERO GLOBAL</div>
            <div className="flex items-center gap-2 text-2xl font-black text-gray-800"><Building size={32} /> NEXUS CORP</div>
            <div className="flex items-center gap-2 text-2xl font-black text-gray-800"><Briefcase size={32} /> VANGUARD TECH</div>
            <div className="flex items-center gap-2 text-2xl font-black text-gray-800"><Globe size={32} /> PACIFIC LINES</div>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM FEATURES GRID */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base lg:text-xl font-bold text-[#0A1A3A] mb-6">The Ultimate Corporate Visa Engine</h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              We provide the infrastructure for multinational corporations to deploy their workforce globally without friction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: idx * 0.1 }} 
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(10,26,58,0.08)] transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#0A1A3A] transition-all duration-300">
                  <feat.icon className="text-blue-600 group-hover:text-[#D4AF37] transition-colors duration-300" size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#0A1A3A] mb-3">{feat.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. METRICS / STATS SECTION */}
      <section className="py-24 bg-[#0A1A3A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5 mix-blend-screen"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { value: "500+", label: "Corporate Clients" },
              { value: "50k+", label: "Visas Processed" },
              { value: "99.8%", label: "Approval Rate" },
              { value: "120+", label: "Global Destinations" }
            ].map((stat, i) => (
              <div key={i} className="text-center py-6 md:py-0">
                <div className="text-lg lg:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3D573] mb-2 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-white/70 font-medium tracking-wide uppercase text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. API INTEGRATION BLOCK */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full mb-6">
              <Zap className="text-blue-600" size={16} />
              <span className="text-blue-800 text-xs font-bold uppercase tracking-widest">Developer API</span>
            </div>
            <h2 className="text-base lg:text-xl font-bold text-[#0A1A3A] mb-6 leading-tight">
              Integrate Global Mobility Directly Into Your Software
            </h2>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
              Our robust RESTful API allows your HR and travel management platforms to automatically query visa requirements, submit documents, and track approval statuses in real-time without leaving your own internal systems.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Webhooks for real-time status updates",
                "Automated document validation",
                "Secure OAuth 2.0 authentication",
                "Dedicated sandbox environment"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#0A1A3A] font-medium">
                  <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <button className="text-[#0A1A3A] font-bold border-2 border-gray-200 px-8 py-3.5 rounded-full hover:border-[#0A1A3A] transition-all flex items-center">
              <FileText size={18} className="mr-2" /> Read Documentation
            </button>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden bg-[#0A1A3A] border border-gray-800 shadow-2xl p-6 lg:p-8">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="text-sm text-green-400 font-mono overflow-x-auto">
              <code>
{`// Example API Request
fetch("https://api.tds.com/v1/applications", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    applicant_id: "EMP-4921",
    destination: "USA",
    visa_type: "B1_BUSINESS",
    priority: "EXPEDITED"
  })
})
.then(res => res.json())
.then(data => console.log(data));

// Output:
// { "status": "processing", "eta": "48_hours" }`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-base font-bold text-[#0A1A3A] text-center mb-12">Enterprise Support FAQ</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/50 bg-white shadow-sm">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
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

      {/* 7. CTA SECTION */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1A3A] to-[#16306B] rounded-[3rem] mx-6 lg:mx-12" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center py-12">
          <h2 className="text-lg md:text-2xl font-bold text-white mb-6">Upgrade Your Global Mobility</h2>
          <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">Join the hundreds of enterprises trusting TDS for fast, secure, and compliant travel documentation.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold px-10 py-4 rounded-full shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/30 transition-all transform hover:-translate-y-1 text-lg flex items-center justify-center">
              Request Demo <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 border-2 border-white/20 text-white font-bold px-10 py-4 rounded-full transition-all text-lg backdrop-blur-sm flex items-center justify-center">
              <Mail size={20} className="mr-2" /> Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorporatePage;
