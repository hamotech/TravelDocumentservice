import React from 'react';
import { motion } from 'framer-motion';
import { Cookie } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-base font-bold text-[#0A1A3A] mb-3 pb-2 border-b border-gray-100">{title}</h2>
    <div className="text-sm text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

const cookieTable = [
  { name: 'tds_cookie_consent', type: 'Essential', purpose: 'Stores your cookie consent preference', duration: '1 year' },
  { name: 'session_id', type: 'Essential', purpose: 'Maintains your active session securely', duration: 'Session' },
  { name: '_ga', type: 'Analytics', purpose: 'Google Analytics — tracks page visits anonymously', duration: '2 years' },
  { name: '_ga_*', type: 'Analytics', purpose: 'Google Analytics session persistence', duration: '2 years' },
];

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-[108px] pb-20">
      <div className="bg-[#0A1A3A] py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6">
            <Cookie className="text-[#D4AF37]" size={16} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Legal</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">Cookie Policy</h1>
          <p className="text-white/60 text-sm">Last updated: 17 May 2026</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-12">

          <Section title="1. What Are Cookies?">
            <p>Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences and improve your experience.</p>
          </Section>

          <Section title="2. How We Use Cookies">
            <p>TDS PTE. LTD. uses cookies for the following purposes:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li><strong>Essential cookies</strong>: Required for the website to function correctly</li>
              <li><strong>Analytics cookies</strong>: Help us understand how visitors use our site (anonymised data only)</li>
              <li><strong>Preference cookies</strong>: Remember your settings and choices</li>
            </ul>
            <p>We do <strong>not</strong> use advertising or tracking cookies for targeted marketing.</p>
          </Section>

          <Section title="3. Cookies We Use">
            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-3 font-bold text-gray-700">Cookie Name</th>
                    <th className="text-left px-4 py-3 font-bold text-gray-700">Type</th>
                    <th className="text-left px-4 py-3 font-bold text-gray-700">Purpose</th>
                    <th className="text-left px-4 py-3 font-bold text-gray-700">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {cookieTable.map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-gray-600">{row.name}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${row.type === 'Essential' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>{row.type}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">{row.purpose}</td>
                      <td className="px-4 py-3 text-gray-500">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="4. Managing Cookies">
            <p>You can control cookies through:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Our cookie consent banner (shown on first visit)</li>
              <li>Your browser settings — most browsers allow you to refuse or delete cookies</li>
              <li>Emailing us at <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a></li>
            </ul>
            <p>Disabling essential cookies may affect the functionality of this website.</p>
          </Section>

          <Section title="5. Changes to This Policy">
            <p>We may update this Cookie Policy periodically. Changes will be reflected with an updated date at the top of this page.</p>
          </Section>

          <Section title="6. Contact">
            <p>For questions about our use of cookies, contact <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a>.</p>
          </Section>
        </motion.div>
      </div>
    </div>
  );
}
