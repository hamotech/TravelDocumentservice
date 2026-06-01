import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, ArrowRight, CheckCircle2, ArrowLeft, KeyRound } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A1A3A] flex items-center justify-center relative overflow-hidden pt-[108px] pb-12 px-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1A3A]/95 to-[#0A1A3A]" />

      {/* Floating glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md mx-auto"
      >
        <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] border border-white/10 p-8 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60" />

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0A1A3A] mb-2">Request Received!</h3>
              <p className="text-gray-500 text-sm mb-2">Your password reset request has been sent to our support team.</p>
              <p className="text-gray-400 text-xs mb-6">
                A member of our team will contact you at your registered email within 2 business hours to reset your account access.
              </p>
              <div className="space-y-3">
                <Link to="/login"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white text-sm font-bold shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:opacity-90 transition-all">
                  <ArrowLeft size={16} /> Back to Login
                </Link>
                <a href="https://wa.me/6586185993?text=Hello%20TDS%2C%20I%20need%20help%20resetting%20my%20portal%20password."
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-emerald-200 text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition-all">
                  Chat on WhatsApp for faster support
                </a>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="flex justify-center mb-6">
                <img src="/logo.png" alt="TDS PTE. LTD." className="h-12 w-auto object-contain" />
              </div>

              <div className="flex flex-col items-center mb-7">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                  <KeyRound className="text-blue-600" size={28} />
                </div>
                <h2 className="text-xl font-bold text-[#0A1A3A] text-center mb-1">Forgot Password?</h2>
                <p className="text-gray-500 text-sm text-center max-w-xs">
                  Enter your registered email and our support team will contact you to reset your access.
                </p>
              </div>

              <form
                action="https://formsubmit.co/support@tdspte.com"
                method="POST"
                onSubmit={() => setSubmitted(true)}
                className="space-y-4"
              >
                <input type="hidden" name="_subject" value="🔑 Password Reset Request — TDS Portal" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">Registered Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="email"
                      name="Email"
                      required
                      placeholder="name@company.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">Full Name (Optional)</label>
                  <input
                    type="text"
                    name="Full Name"
                    placeholder="Help us verify your identity"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <button type="submit"
                  className="w-full bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] transition-all flex items-center justify-center gap-2 text-sm mt-2">
                  Send Reset Request <ArrowRight size={16} />
                </button>

                <a href="https://wa.me/6586185993?text=Hello%20TDS%2C%20I%20need%20help%20resetting%20my%20portal%20password."
                  target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-emerald-200 text-emerald-700 text-sm font-semibold hover:bg-emerald-50 transition-all">
                  <span className="text-[13px]">💬</span> Chat on WhatsApp for Instant Help
                </a>
              </form>

              <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                <Link to="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 font-medium transition-colors">
                  <ArrowLeft size={14} /> Back to Login
                </Link>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 mt-4 opacity-60">
          <ShieldCheck size={14} className="text-white" />
          <span className="text-white text-xs font-medium">256-bit SSL · TDS PTE. LTD. Singapore</span>
        </div>
      </motion.div>
    </div>
  );
}
