import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-base font-bold text-[#0A1A3A] mb-3 pb-2 border-b border-gray-100">{title}</h2>
    <div className="text-sm text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-[108px] pb-20">
      <div className="bg-[#0A1A3A] py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6">
            <FileText className="text-[#D4AF37]" size={16} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Legal</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">Terms & Conditions</h1>
          <p className="text-white/60 text-sm">Last updated: 17 May 2026</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-12">
          <Section title="1. Acceptance of Terms">
            <p>By accessing or using the website and services of TRAVEL DOCUMENT SERVICES (TDS) PTE. LTD. ("TDS", "we"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.</p>
          </Section>

          <Section title="2. Services Description">
            <p>TDS provides travel documentation consultancy services including visa application assistance, passport support, and travel documentation advisory. We act as a facilitator — all final visa and entry decisions remain at the sole discretion of the relevant embassy, consulate, or immigration authority.</p>
            <p className="bg-amber-50 border border-amber-100 rounded-lg p-3 text-amber-800 text-xs">
              <strong>Important Disclaimer:</strong> Visa approval decisions are subject to embassy and immigration authority regulations. Processing times may vary depending on embassy requirements. TDS does not guarantee visa approval.
            </p>
          </Section>

          <Section title="3. User Obligations">
            <ul className="list-disc ml-5 space-y-1">
              <li>You must provide accurate, complete, and truthful information in all forms and applications.</li>
              <li>You are responsible for ensuring your documents are valid and authentic.</li>
              <li>Submission of false or misleading information may result in application rejection and potential legal consequences.</li>
              <li>You must be at least 18 years old to use our services independently.</li>
            </ul>
          </Section>

          <Section title="4. Fees & Payments">
            <p>Service fees are communicated prior to engagement. Fees cover consultation and processing assistance only — they do not guarantee visa approval. Embassy fees, if applicable, are separate and non-refundable.</p>
            <p>Refund eligibility is determined on a case-by-case basis in accordance with our Refund Policy communicated at the time of engagement.</p>
          </Section>

          <Section title="5. Limitation of Liability">
            <p>To the fullest extent permitted by law, TDS shall not be liable for:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Visa rejections, delays, or immigration authority decisions</li>
              <li>Losses arising from inaccurate information provided by clients</li>
              <li>Indirect, incidental, or consequential losses</li>
              <li>Travel disruptions resulting from processing delays</li>
            </ul>
          </Section>

          <Section title="6. Intellectual Property">
            <p>All content on this website — including text, graphics, logos, and design — is the property of TDS PTE. LTD. or its licensors and is protected by applicable intellectual property laws. Unauthorised reproduction is prohibited.</p>
          </Section>

          <Section title="7. Privacy">
            <p>Your use of our services is also governed by our <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a>, which is incorporated into these Terms by reference.</p>
          </Section>

          <Section title="8. Governing Law">
            <p>These Terms are governed by the laws of the Republic of Singapore. Any disputes shall be subject to the exclusive jurisdiction of the courts of Singapore.</p>
          </Section>

          <Section title="9. Changes to Terms">
            <p>TDS reserves the right to modify these Terms at any time. Continued use of our services after changes constitutes acceptance of the revised Terms.</p>
          </Section>

          <Section title="10. Contact">
            <p>For questions regarding these Terms, contact us at <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a>.</p>
          </Section>
        </motion.div>
      </div>
    </div>
  );
}
