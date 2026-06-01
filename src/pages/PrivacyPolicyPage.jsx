import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, Mail, Phone } from 'lucide-react';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-base font-bold text-[#0A1A3A] mb-3 pb-2 border-b border-gray-100">{title}</h2>
    <div className="text-sm text-gray-600 leading-relaxed space-y-3">{children}</div>
  </div>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-[108px] pb-20">
      {/* Hero */}
      <div className="bg-[#0A1A3A] py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6">
            <Shield className="text-[#D4AF37]" size={16} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Legal & Compliance</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">Privacy Policy</h1>
          <p className="text-white/60 text-sm max-w-xl mx-auto">
            Last updated: 17 May 2026 · Effective for all TDS PTE. LTD. services
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-12"
        >
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-10 flex items-start gap-3">
            <Lock className="text-blue-600 shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-blue-800 leading-relaxed">
              <strong>TDS PTE. LTD.</strong> is committed to protecting your privacy and personal data in accordance with the Singapore Personal Data Protection Act (PDPA) and applicable international data protection laws.
            </p>
          </div>

          <Section title="1. Who We Are">
            <p>
              TRAVEL DOCUMENT SERVICES (TDS) PTE. LTD. ("TDS", "we", "our", "us") is a Singapore-incorporated company providing travel documentation consultancy, visa assistance, and global mobility services.
            </p>
            <p>
              <strong>Registered in Singapore.</strong> Queries regarding this Privacy Policy may be directed to <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a>.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We collect personal data you provide voluntarily, including:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Full name, email address, phone number</li>
              <li>Company or organisation name</li>
              <li>Travel destination and visa requirements</li>
              <li>Documents uploaded for visa/passport processing (e.g., passport copies, photographs)</li>
              <li>Communication records (email, WhatsApp, contact form submissions)</li>
            </ul>
            <p>We do <strong>not</strong> collect financial payment card details directly. Any payments are processed through secured third-party providers.</p>
          </Section>

          <Section title="3. How We Use Your Information">
            <ul className="list-disc ml-5 space-y-1">
              <li>To process your visa or travel documentation applications</li>
              <li>To communicate updates regarding your application status</li>
              <li>To respond to enquiries and provide customer support</li>
              <li>To comply with legal and regulatory obligations</li>
              <li>To send relevant service updates (you may opt out at any time)</li>
            </ul>
          </Section>

          <Section title="4. Disclosure of Information">
            <p>We do not sell, trade, or rent your personal data to third parties. We may share your information only with:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Relevant embassies, consulates, and immigration authorities as required for processing</li>
              <li>Authorised service providers assisting in document handling (under strict confidentiality agreements)</li>
              <li>Regulatory bodies when required by law</li>
            </ul>
          </Section>

          <Section title="5. Data Retention">
            <p>
              We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, or as required by applicable laws. Application records are typically retained for <strong>5 years</strong> from the date of last service, unless a longer retention period is required.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>Under the PDPA and applicable laws, you have the right to:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Access your personal data held by us</li>
              <li>Correct inaccurate or incomplete personal data</li>
              <li>Withdraw consent for non-essential processing</li>
              <li>Request deletion of your data (subject to legal obligations)</li>
            </ul>
            <p>To exercise these rights, email us at <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a>.</p>
          </Section>

          <Section title="7. Cookies">
            <p>Our website uses cookies to improve your browsing experience and analyse site usage. For full details, see our <a href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</a>. You may control cookie preferences through your browser settings or our cookie consent tool.</p>
          </Section>

          <Section title="8. Security">
            <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. All data transmissions are encrypted via HTTPS/TLS.</p>
          </Section>

          <Section title="9. Third-Party Links">
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their respective privacy policies.</p>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>We may update this Privacy Policy periodically. Material changes will be communicated via email or a prominent notice on our website. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
          </Section>

          <Section title="11. Contact Us">
            <div className="space-y-2">
              <p className="flex items-center gap-2"><Mail size={15} className="text-blue-600" /> <a href="mailto:support@tdspte.com" className="text-blue-600 hover:underline">support@tdspte.com</a></p>
              <p className="flex items-center gap-2"><Phone size={15} className="text-blue-600" /> +65 8618 5993</p>
            </div>
          </Section>
        </motion.div>
      </div>
    </div>
  );
}
