import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, Briefcase, ShieldCheck, ArrowRight, CheckCircle2, Globe, FileCheck, Users } from 'lucide-react';

const STATS = [
  { icon: FileCheck, value: '100+', label: 'Destinations' },
  { icon: Globe,     value: '24h',  label: 'Express Processing' },
  { icon: CheckCircle2, value: '100%', label: 'Commitment' },
  { icon: Users,     value: '24/7', label: 'Support' },
];

const benefits = [
  'Track all your visa applications in real-time',
  'Download official documentation instantly',
  'Dedicated visa consultant assigned to you',
  'Priority processing for enterprise accounts',
];

const Field = ({ label, name, type = 'text', placeholder, icon: Icon }) => {
  const [show, setShow] = useState(false);
  const isPass = type === 'password';
  return (
    <div>
      <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />}
        <input
          type={isPass ? (show ? 'text' : 'password') : type}
          name={name}
          required
          placeholder={placeholder}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-10 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        {isPass && (
          <button type="button" onClick={() => setShow(p => !p)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default function SignUpPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A1A3A] flex items-center justify-center relative overflow-hidden pt-[108px] pb-12 px-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1525597194751-66b2a8d16724?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-8" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1A3A]/95 via-[#0A1A3A]/90 to-[#0d2251]" />

      <div className="relative z-10 w-full max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

        {/* LEFT */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="hidden lg:block pt-4">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-8">
            <ShieldCheck className="text-[#D4AF37]" size={16} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Enterprise Client Portal</span>
          </div>
          <h1 className="text-lg xl:text-2xl font-bold text-white mb-5 leading-tight">
            Start Your <br /><span className="text-[#D4AF37]">Global Journey</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-md">
            Create your TDS enterprise account and unlock seamless visa, passport, and travel documentation management.
          </p>

          <div className="space-y-4 mb-10">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i + 0.3 }}
                className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#D4AF37]/20 rounded-full flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-[#D4AF37]" size={14} />
                </div>
                <span className="text-white/70 text-sm">{b}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                <s.icon className="text-[#D4AF37]" size={20} />
                <div>
                  <div className="text-lg font-bold text-white">{s.value}</div>
                  <div className="text-[10px] text-white/50 uppercase tracking-wider">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="w-full max-w-md mx-auto lg:ml-auto">
          <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] border border-white/10 p-8 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60" />

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#0A1A3A] mb-2">Account Request Received!</h3>
                <p className="text-gray-500 text-sm mb-2">Your registration details have been securely sent to our team.</p>
                <p className="text-gray-400 text-xs mb-6">We'll review your application and contact you within 2 business hours to activate your account.</p>
                <Link to="/login" className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:underline">
                  ← Back to Login
                </Link>
              </motion.div>
            ) : (
              <>
                <div className="flex justify-center mb-5">
                  <img src="/logo.png" alt="TDS PTE. LTD." className="h-12 w-auto object-contain" />
                </div>
                <h2 className="text-xl font-bold text-[#0A1A3A] text-center mb-1">Create Enterprise Account</h2>
                <p className="text-gray-500 text-xs text-center mb-6">All details are securely processed by TDS</p>

                <form
                  action="https://formsubmit.co/support@tdspte.com"
                  method="POST"
                  onSubmit={() => setSubmitted(true)}
                  className="space-y-4"
                >
                  <input type="hidden" name="_subject" value="🆕 New Client Sign Up — TDS Portal" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  <div className="grid grid-cols-2 gap-3">
                    <Field label="First Name" name="First Name" placeholder="John" icon={User} />
                    <Field label="Last Name" name="Last Name" placeholder="Doe" icon={User} />
                  </div>
                  <Field label="Email Address" type="email" name="Email" placeholder="john@company.com" icon={Mail} />
                  <Field label="Phone Number" type="tel" name="Phone" placeholder="+65 8618 5993" icon={Phone} />
                  <Field label="Company Name" name="Company" placeholder="Your Company Pte. Ltd." icon={Briefcase} />
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">Service Required</label>
                    <select name="Service Required" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
                      <option value="">Select a service...</option>
                      <option>Tourist Visa</option>
                      <option>Business Visa</option>
                      <option>Work Visa</option>
                      <option>Student Visa</option>
                      <option>Passport Renewal</option>
                      <option>Corporate Travel Solutions</option>
                      <option>Immigration Consultation</option>
                    </select>
                  </div>
                  <Field label="Create Password" type="password" name="Password" placeholder="Min. 8 characters" icon={Lock} />

                  <div className="flex items-start gap-2 pt-1">
                    <input type="checkbox" id="terms" required className="w-4 h-4 mt-0.5 rounded accent-blue-600 cursor-pointer shrink-0" />
                    <label htmlFor="terms" className="text-xs text-gray-500 cursor-pointer">
                      I agree to TDS{' '}
                      <Link to="/terms" className="text-blue-600 font-semibold hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="/privacy-policy" className="text-blue-600 font-semibold hover:underline">Privacy Policy</Link>
                    </label>
                  </div>

                  <button type="submit"
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 text-sm mt-1">
                    Create Account <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-5 pt-5 border-t border-gray-100 text-center">
                  <p className="text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-blue-600 hover:underline">Sign In</Link>
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Security badge */}
          <div className="flex items-center justify-center gap-2 mt-4 opacity-60">
            <ShieldCheck size={14} className="text-white" />
            <span className="text-white text-xs font-medium">256-bit SSL Encrypted · Singapore Registered</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
