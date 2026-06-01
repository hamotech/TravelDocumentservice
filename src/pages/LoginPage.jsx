import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Globe, FileCheck, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const STATS = [
  { icon: FileCheck, value: '100+', label: 'Destinations' },
  { icon: Globe,     value: '24h',  label: 'Express Processing' },
  { icon: CheckCircle2, value: '100%', label: 'Commitment' },
  { icon: Users,     value: '24/7', label: 'Support' },
];

const InputField = ({ label, type = 'text', name, placeholder, icon: Icon, extra }) => {
  const [show, setShow] = useState(false);
  const isPass = type === 'password';
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">{label}</label>
        {extra}
      </div>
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

export default function LoginPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A1A3A] flex items-center justify-center relative overflow-hidden pt-[108px] pb-12 px-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1A3A]/95 to-[#0A1A3A]" />

      <div className="relative z-10 w-full max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="hidden lg:block">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-8">
            <ShieldCheck className="text-[#D4AF37]" size={16} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Enterprise Secure Portal</span>
          </div>
          <h1 className="text-lg xl:text-2xl font-bold text-white mb-5 leading-tight">
            Secure Client<br /><span className="text-[#D4AF37]">Portal Access</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-md">
            Access your travel documentation, visa applications, and global mobility services — securely and instantly.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.3 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <s.icon className="text-[#D4AF37]" size={20} />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">{s.value}</div>
                  <div className="text-[11px] text-white/50 uppercase tracking-wider font-medium">{s.label}</div>
                </div>
              </motion.div>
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
                <h3 className="text-xl font-bold text-[#0A1A3A] mb-2">Login Details Received</h3>
                <p className="text-gray-500 text-sm mb-6">Our team has received your access request. You'll be contacted within 2 business hours.</p>
                <Link to="/" className="text-blue-600 text-sm font-semibold hover:underline">← Back to Home</Link>
              </motion.div>
            ) : (
              <>
                <div className="flex justify-center mb-6">
                  <img src="/logo.png" alt="TDS PTE. LTD." className="h-12 w-auto object-contain" />
                </div>
                <h2 className="text-xl font-bold text-[#0A1A3A] text-center mb-1">Welcome Back</h2>
                <p className="text-gray-500 text-sm text-center mb-7">Sign in to your enterprise account</p>

                <form
                  action="https://formsubmit.co/support@tdspte.com"
                  method="POST"
                  onSubmit={() => setSubmitted(true)}
                  className="space-y-4"
                >
                  <input type="hidden" name="_subject" value="🔐 New Client Login — TDS Portal" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  <InputField label="Email Address" type="email" name="Email" placeholder="name@company.com" icon={Mail} />
                  <InputField label="Password" type="password" name="Password" placeholder="••••••••" icon={Lock}
                    extra={<Link to="/forgot-password" className="text-[11px] font-bold text-blue-600 hover:underline">Forgot Password?</Link>}
                  />

                  <div className="flex items-center gap-2 pt-1">
                    <input type="checkbox" id="remember" name="Remember Me" className="w-4 h-4 rounded accent-blue-600 cursor-pointer" />
                    <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">Remember me for 30 days</label>
                  </div>

                  <button type="submit"
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 text-sm mt-2">
                    Sign In <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                  <p className="text-sm text-gray-500">
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-bold text-blue-600 hover:underline">Create Account</Link>
                  </p>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
