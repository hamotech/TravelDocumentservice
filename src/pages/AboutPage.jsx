import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Target, 
  Eye, 
  Zap, 
  ShieldCheck, 
  Users, 
  Clock, 
  FileCheck, 
  CheckCircle, 
  Briefcase, 
  Headphones, 
  TrendingUp, 
  Globe, 
  Award,
  Linkedin,
  Mail,
  Phone,
  Plane,
  Cpu,
  Rocket,
  Globe2,
  Lock,
  ArrowRight
} from 'lucide-react';

const HERO_BG_PATH = '/sg_skyline_hero_1778777651236.png';
const ABOUT_IMG_PATH = '/sg_landmark_about_1778777677078.png';

const StatCard = ({ value, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-10 flex flex-col items-center text-center group hover:bg-white transition-all duration-500"
  >
    <h3 className="text-lg font-black text-primary-blue mb-2 tracking-tighter">{value}</h3>
    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{label}</p>
  </motion.div>
);

const ValueCard = ({ icon: Icon, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex flex-col items-center p-8 bg-primary-blue/5 rounded-[2rem] border border-primary-blue/5 hover:bg-primary-blue hover:text-white transition-all duration-500 group"
  >
    <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-primary-blue" size={32} />
    </div>
    <span className="text-sm font-bold uppercase tracking-[0.2em]">{label}</span>
  </motion.div>
);

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[108px] md:pt-0">
        {/* Animated Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 transition-transform duration-[20s]"
          style={{ backgroundImage: `url(${HERO_BG_PATH})` }}
        />
        <div className="absolute inset-0 bg-primary-blue/80 backdrop-blur-[2px]" />
        
        {/* World Map Glow Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-screen">
          <Globe2 className="w-full h-full scale-125" />
        </div>

        {/* Airplane Trail Animation */}
        <motion.div
          className="absolute top-1/3 left-0 opacity-40 z-10"
          animate={{ x: ["-20%", "150%"], y: [0, -150], rotate: [10, 0, 10] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          <div className="relative">
            <Plane size={80} className="text-accent-yellow drop-shadow-[0_0_20px_rgba(245,180,0,0.6)]" />
            <div className="absolute top-1/2 right-full w-64 h-[2px] bg-gradient-to-l from-accent-yellow to-transparent" />
          </div>
        </motion.div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2.5 rounded-full mb-10"
          >
            <Rocket className="text-accent-yellow" size={20} />
            <span className="text-white text-xs font-bold uppercase tracking-[0.3em]">Established in 2026 • Future of Documentation</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-xl font-bold text-white mb-8 leading-[1.05] tracking-tight"
          >
            Redefining Global <br />
            <span className="text-accent-yellow font-['Playfair_Display'] italic">Travel Documentation</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12"
          >
            A fresh, technology-driven approach to visa consultancy and global mobility. 
            Speed, trust, and professionalism—delivered through innovation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-6"
          >
            <button className="btn-primary px-12 py-5 text-xl uppercase tracking-widest shadow-2xl shadow-accent-yellow/20">Get Started</button>
            <button className="btn-secondary !text-white !border-white/30 !backdrop-blur-xl px-12 py-5 text-xl uppercase tracking-widest">Contact Consultant</button>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-12 opacity-50 grayscale hover:grayscale-0 transition-all">
             <div className="flex flex-col items-center">
                <ShieldCheck className="text-white mb-2" size={32} />
                <span className="text-[10px] text-white font-bold uppercase tracking-widest">Secure</span>
             </div>
             <div className="flex flex-col items-center">
                <Cpu className="text-white mb-2" size={32} />
                <span className="text-[10px] text-white font-bold uppercase tracking-widest">AI-Driven</span>
             </div>
             <div className="flex flex-col items-center">
                <Globe className="text-white mb-2" size={32} />
                <span className="text-[10px] text-white font-bold uppercase tracking-widest">Global</span>
             </div>
          </div>
        </div>
      </section>

      {/* 2. Modern Company Introduction */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-[2px] bg-accent-yellow" />
                <span className="text-accent-yellow font-bold uppercase tracking-[0.4em] text-xs">Singapore 2026</span>
              </div>
              
              <h2 className="text-xl font-bold mb-10 leading-[1.1] text-primary-blue tracking-tight">
                A New Era of <br />
                <span className="text-gradient-blue font-['Playfair_Display'] italic">Travel Intelligence</span>
              </h2>
              
              <div className="space-y-8 text-gray-500 text-lg leading-relaxed mb-12">
                <p>
                  Established in 2026, **TRAVEL DOCUMENT SERVICES (TDS) PTE. LTD.** is Singapore’s fastest-growing technology-driven travel documentation firm. 
                  We don’t just process papers; we engineer seamless global mobility.
                </p>
                <p>
                  Our foundation is built on modern startup agility combined with enterprise-grade security standards. 
                  We are here to disrupt the traditional bureaucracy of international travel.
                </p>
                
                <div className="grid grid-cols-2 gap-6 pt-6">
                   <div className="flex items-center space-x-3">
                      <CheckCircle className="text-accent-yellow" size={20} />
                      <span className="text-primary-blue font-bold">Born in Singapore</span>
                   </div>
                   <div className="flex items-center space-x-3">
                      <CheckCircle className="text-accent-yellow" size={20} />
                      <span className="text-primary-blue font-bold">Tech-Centric Flow</span>
                   </div>
                   <div className="flex items-center space-x-3">
                      <CheckCircle className="text-accent-yellow" size={20} />
                      <span className="text-primary-blue font-bold">24/7 Global Desk</span>
                   </div>
                   <div className="flex items-center space-x-3">
                      <CheckCircle className="text-accent-yellow" size={20} />
                      <span className="text-primary-blue font-bold">Verified Security</span>
                   </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src="https://images.unsplash.com/photo-1525597194751-66b2a8d16724?w=400&h=600&fit=crop" className="rounded-3xl shadow-xl hover:scale-105 transition-transform" alt="Airport" />
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop" className="rounded-3xl shadow-xl hover:scale-105 transition-transform" alt="Office" />
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=400&fit=crop" className="rounded-3xl shadow-xl hover:scale-105 transition-transform" alt="Singapore" />
                  <img src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=400&h=600&fit=crop" className="rounded-3xl shadow-xl hover:scale-105 transition-transform" alt="Business" />
                </div>
              </div>
              
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-2xl border border-white text-center min-w-[200px]"
              >
                <div className="flex justify-center mb-4">
                  <img src="/logo.png" alt="TDS PTE. LTD." className="h-10 w-auto object-contain" />
                </div>
                <h4 className="text-primary-blue font-black text-xs uppercase tracking-widest leading-tight">
                  Singapore Based <br />
                  <span className="text-accent-yellow">Globally Connected</span>
                </h4>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Vision Section (Luxury Dark) */}
      <section className="py-32 bg-primary-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 1000 1000" className="w-full h-full text-white">
             <circle cx="500" cy="500" r="400" stroke="currentColor" fill="none" strokeWidth="1" strokeDasharray="10 20" />
             <circle cx="500" cy="500" r="300" stroke="currentColor" fill="none" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h4 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent-yellow font-bold uppercase tracking-[0.4em] text-xs mb-10"
            >
              Our Vision
            </motion.h4>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-3xl p-6 md:p-10 rounded-[2rem] border border-white/10 shadow-3xl"
            >
              <QuoteIcon className="text-accent-yellow mb-4 opacity-30 mx-auto" size={24} />
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6 leading-relaxed italic font-['Playfair_Display']">
                “To become Singapore’s most trusted and innovative travel documentation partner for individuals and businesses worldwide.”
              </h3>
              <div className="w-12 h-1 bg-accent-yellow mx-auto rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Clients Trust Us */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-lg md:text-2xl font-bold text-primary-blue mb-6">Built on <span className="text-accent-yellow">Excellence</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-medium">Providing premium guidance and absolute security in every documentation process.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: Lock, title: 'Secure Documentation', desc: 'Enterprise-grade encryption for all sensitive client data.' },
              { icon: Zap, title: 'Fast Turnaround', desc: 'AI-assisted workflows ensuring 24–72 hour processing.' },
              { icon: Users, title: 'Expert Consultants', desc: 'A team of professionals with deep immigration insight.' },
              { icon: Globe, title: 'Transparent Service', desc: 'No hidden fees. Real-time status tracking for every case.' },
              { icon: Target, title: 'Personalized Guidance', desc: 'Tailored travel solutions for unique business needs.' },
              { icon: Briefcase, title: 'Corporate Expertise', desc: 'Specialized support for MNCs and global delegations.' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group p-10 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:border-accent-yellow/30 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-primary-blue/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-blue transition-colors duration-500">
                  <item.icon className="text-primary-blue group-hover:text-accent-yellow transition-colors duration-500" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-primary-blue mb-4 tracking-tight">{item.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Modern Statistics Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <StatCard value="2026" label="Founded In" delay={0.1} />
            <StatCard value="100+" label="Destinations Covered" delay={0.2} />
            <StatCard value="24h" label="Fastest Processing" delay={0.3} />
            <StatCard value="100%" label="Client First" delay={0.4} />
          </div>
        </div>
      </section>

      {/* 6. Global Travel Experience */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
             <ExperienceRow 
               img="https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&h=600&fit=crop"
               title="Stress-Free Documentation"
               desc="We handle the complexity so you can focus on the journey. Our modern digital platform ensures your documents are always correct and submitted on time."
               reverse={false}
             />
             <ExperienceRow 
               img="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800&h=600&fit=crop"
               title="Corporate Travel Synergy"
               desc="Optimizing global mobility for teams and executives. Our enterprise solutions integrate seamlessly with your corporate travel policy."
               reverse={true}
             />
          </div>
        </div>
      </section>

      {/* 7. Company Values Section */}
      <section className="py-32 bg-primary-blue relative overflow-hidden">
        <div className="container mx-auto px-6">
          <h2 className="text-lg font-bold text-white text-center mb-20 tracking-tight">Our Core <span className="text-accent-yellow">Values</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            <ValueCard icon={ShieldCheck} label="Integrity" delay={0.1} />
            <ValueCard icon={Zap} label="Speed" delay={0.2} />
            <ValueCard icon={Lock} label="Security" delay={0.3} />
            <ValueCard icon={Users} label="Commitment" delay={0.4} />
            <ValueCard icon={Award} label="Professionalism" delay={0.5} />
            <ValueCard icon={TrendingUp} label="Innovation" delay={0.6} />
          </div>
        </div>
      </section>

      {/* 8. Future Growth Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-16 rounded-[4rem] border border-gray-100"
              >
                 <h4 className="text-accent-yellow font-bold uppercase tracking-[0.3em] text-xs mb-6">The Road Ahead</h4>
                 <h2 className="text-lg font-bold text-primary-blue mb-8 tracking-tight">Expanding Global <br /> <span className="text-accent-yellow">Connectivity</span></h2>
                 <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                    By late 2026, TDS plans to open regional offices in London, New York, and Tokyo, providing locally-integrated documentation support for our Singapore clients abroad.
                 </p>
                 <div className="space-y-4">
                    <GrowthIndicator label="Digital Infrastructure Phase 2" progress={85} />
                    <GrowthIndicator label="EMEA Partnership Expansion" progress={60} />
                    <GrowthIndicator label="AI-Consultant V2 Launch" progress={40} />
                 </div>
              </motion.div>
              <div className="relative">
                 <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=800&fit=crop" className="rounded-[4rem] shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000" alt="Tech" />
                 <div className="absolute inset-0 bg-primary-blue/20 rounded-[4rem] mix-blend-overlay" />
              </div>
           </div>
        </div>
      </section>

      {/* 9. Premium CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-primary-blue rounded-[5rem] p-20 md:p-32 text-center relative overflow-hidden group">
             <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-accent-yellow)_0%,_transparent_70%)]" />
             </div>
             <h2 className="text-lg md:text-lg font-bold text-white mb-12 relative z-10 leading-tight">
                Your Trusted Partner for <br />
                <span className="text-accent-yellow">Global Travel</span> Documentation
             </h2>
             <div className="flex flex-col sm:flex-row justify-center gap-8 relative z-10">
                <button className="btn-primary py-6 px-16 text-xl uppercase tracking-widest shadow-2xl hover:scale-110">Apply Now</button>
                <button className="btn-secondary !text-white !border-white/30 py-6 px-16 text-xl uppercase tracking-widest hover:bg-white/10">Talk to Our Team</button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ExperienceRow = ({ img, title, desc, reverse }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-20`}
  >
    <div className="lg:w-1/2">
       <img src={img} className="rounded-[3rem] shadow-3xl w-full h-[500px] object-cover" alt={title} />
    </div>
    <div className="lg:w-1/2">
       <h3 className="text-lg font-bold text-primary-blue mb-8 tracking-tight">{title}</h3>
       <p className="text-gray-500 text-xl leading-relaxed mb-8">{desc}</p>
       <button className="flex items-center text-primary-blue font-bold group">
          Learn More <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
       </button>
    </div>
  </motion.div>
);

const GrowthIndicator = ({ label, progress }) => (
  <div className="space-y-2">
     <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-primary-blue/60">
        <span>{label}</span>
        <span>{progress}%</span>
     </div>
     <div className="w-full h-2 bg-primary-blue/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-accent-yellow"
        />
     </div>
  </div>
);

const QuoteIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 6.79086 11.8079 5 14.017 5V3C10.7033 3 8.017 5.68629 8.017 9V15C8.017 18.3137 10.7033 21 14.017 21ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H7.017C6.46472 8 6.017 8.44772 6.017 9V12C6.017 12.5523 5.56929 13 5.017 13H3.017C2.46472 13 2.017 12.5523 2.017 12V9C2.017 6.79086 3.80787 5 6.017 5V3C2.7033 3 0.017 5.68629 0.017 9V15C0.017 18.3137 2.7033 21 6.017 21Z" />
  </svg>
);

export default AboutPage;
