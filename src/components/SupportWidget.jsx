import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Bot, Sparkles, Send, X, ChevronDown, ArrowRight, Clock, FileText, Globe, Phone, Calendar, RefreshCcw } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/6586185993?text=Hello%20TDS%20PTE.%20LTD.%2C%0AI%20would%20like%20assistance%20regarding%20visa%20and%20travel%20documentation%20services.';

const AI_RESPONSES = {
  'visa processing time': {
    text: "Most visa applications take **3–15 business days** depending on the destination country and visa type. Express processing is available for select destinations — typically **1–3 business days**. Would you like a specific country estimate?",
    suggestions: ['Required Documents', 'Supported Countries', 'Chat on WhatsApp']
  },
  'required documents': {
    text: "Standard documents typically include:\n• Valid passport (6+ months validity)\n• Completed application form\n• Passport-size photos\n• Proof of accommodation & return flight\n• Bank statements (last 3 months)\n• Employment letter or business registration\n\nRequirements vary by country.",
    suggestions: ['Visa Processing Time', 'Apply Now', 'Chat on WhatsApp']
  },
  'passport renewal': {
    text: "We handle **Singapore passport renewals** and international passport assistance.\n\nRequired documents:\n• Current passport\n• IC copy (front & back)\n• 1 recent passport photo\n\nProcessing: **3–7 business days**. Contact us to schedule a collection.",
    suggestions: ['Book Appointment', 'Contact Support', 'Chat on WhatsApp']
  },
  'business visa': {
    text: "Our **Business Visa** service covers corporate travel to 100+ countries including the US, UK, Schengen, China, and UAE.\n\nWe handle:\n• Invitation letter coordination\n• Embassy submissions\n• Express processing\n• Multi-entry visas\n\nContact our corporate desk for a tailored quote.",
    suggestions: ['Processing Time', 'Required Documents', 'Chat on WhatsApp']
  },
  'tourist visa': {
    text: "We assist with **tourist visas** to all major destinations including:\n🇺🇸 USA · 🇬🇧 UK · 🇦🇺 Australia · 🇨🇦 Canada · 🇯🇵 Japan · 🇩🇪 Schengen\n\nProcessing time is typically **5–15 working days**. Start your application online or drop us a WhatsApp message.",
    suggestions: ['Start Application', 'Processing Time', 'Chat on WhatsApp']
  },
  'office hours': {
    text: "🕘 **TDS PTE. LTD. Office Hours:**\n\nMonday – Friday: 9:00 AM – 6:00 PM\nSaturday: 10:00 AM – 2:00 PM\nSunday & Public Holidays: Closed\n\n📍 Singapore\n📧 support@tdspte.com\n📞 +65 8618 5993",
    suggestions: ['Contact Support', 'Book Appointment', 'Chat on WhatsApp']
  },
  'contact details': {
    text: "📬 **Contact TDS PTE. LTD.**\n\n📧 Email: support@tdspte.com\n📞 WhatsApp: +65 8618 5993\n🌐 Website: tdspte.com\n📍 Singapore (Registered Entity)\n\nOur team typically responds within **2 business hours** during office hours.",
    suggestions: ['Office Hours', 'Book Appointment', 'Chat on WhatsApp']
  },
  'supported countries': {
    text: "We support visa applications for **100+ countries**, including:\n\n🌏 Asia: Japan, China, India, Malaysia, Thailand\n🌍 Europe: UK, Schengen (26 countries), Germany, France\n🌎 Americas: USA, Canada, Brazil\n🌐 Middle East: UAE, Qatar, Saudi Arabia\n🇦🇺 Oceania: Australia, New Zealand",
    suggestions: ['Visa Processing Time', 'Required Documents', 'Chat on WhatsApp']
  },
  'pricing': {
    text: "Our service fees vary based on destination, visa type, and processing speed.\n\n**Starting from SGD 80** for standard tourist visas.\n\nFor an accurate quote, please contact us via WhatsApp or email — we'll get back to you within 2 hours.",
    suggestions: ['Chat on WhatsApp', 'Contact Support', 'Office Hours']
  },
  'appointment': {
    text: "📅 **Book a Consultation**\n\nWe offer free 15-minute consultations to assess your documentation needs.\n\nTo book:\n1. WhatsApp us at +65 8618 5993\n2. Email support@tdspte.com\n3. Or submit your enquiry via our website contact form.",
    suggestions: ['Chat on WhatsApp', 'Contact Support', 'Office Hours']
  },
  'default': {
    text: "Thanks for reaching out! I'm the TDS AI Assistant and can help with questions about visas, passports, processing times, and more.\n\nFor urgent or complex enquiries, our team is available via WhatsApp — we typically respond within 2 hours during business hours.",
    suggestions: ['Visa Processing Time', 'Required Documents', 'Chat on WhatsApp']
  }
};

const QUICK_CHIPS = [
  { label: 'Visa Processing Time', key: 'visa processing time', icon: Clock },
  { label: 'Required Documents', key: 'required documents', icon: FileText },
  { label: 'Passport Renewal', key: 'passport renewal', icon: RefreshCcw },
  { label: 'Supported Countries', key: 'supported countries', icon: Globe },
  { label: 'Office Hours', key: 'office hours', icon: Calendar },
  { label: 'Pricing', key: 'pricing', icon: Phone },
];

function parseKey(text) {
  const lower = text.toLowerCase();
  if (lower.includes('processing time') || lower.includes('how long')) return 'visa processing time';
  if (lower.includes('document') || lower.includes('require')) return 'required documents';
  if (lower.includes('passport') || lower.includes('renew')) return 'passport renewal';
  if (lower.includes('business visa') || lower.includes('corporate')) return 'business visa';
  if (lower.includes('tourist') || lower.includes('travel visa')) return 'tourist visa';
  if (lower.includes('office hour') || lower.includes('open') || lower.includes('timing')) return 'office hours';
  if (lower.includes('contact') || lower.includes('email') || lower.includes('phone')) return 'contact details';
  if (lower.includes('countr') || lower.includes('destination')) return 'supported countries';
  if (lower.includes('price') || lower.includes('cost') || lower.includes('fee') || lower.includes('pricing')) return 'pricing';
  if (lower.includes('appointment') || lower.includes('book') || lower.includes('consult')) return 'appointment';
  return 'default';
}

function formatText(text) {
  return text.split('\n').map((line, i) => {
    const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return <p key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: bold }} />;
  });
}

const TypingBubble = () => (
  <div className="flex items-end gap-2 mb-3">
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shrink-0">
      <Bot size={14} className="text-white" />
    </div>
    <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
      <div className="flex gap-1 items-center h-4">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 bg-gray-400 rounded-full"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  </div>
);

export default function SupportWidget() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hi there! 👋 I'm the **TDS AI Assistant**.\n\nI can instantly answer questions about visas, passports, processing times, and more. What can I help you with today?",
      suggestions: ['Visa Processing Time', 'Required Documents', 'Passport Renewal', 'Office Hours']
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [waHovered, setWaHovered] = useState(false);
  const [aiHovered, setAiHovered] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [messages, chatOpen, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { from: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const key = parseKey(text);
      const response = AI_RESPONSES[key] || AI_RESPONSES['default'];
      setMessages(prev => [...prev, { from: 'bot', text: response.text, suggestions: response.suggestions }]);
    }, 1200);
  };

  const handleSuggestion = (label) => {
    if (label === 'Chat on WhatsApp' || label === 'Book Appointment') {
      window.open(WHATSAPP_URL, '_blank');
      return;
    }
    if (label === 'Start Application') {
      window.location.href = '/apply';
      return;
    }
    sendMessage(label);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">

      {/* ── AI CHAT WINDOW ── */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="w-[340px] sm:w-[380px] bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden flex flex-col"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-none">TDS AI Assistant</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <p className="text-white/80 text-[11px]">Online · Instant answers</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <X size={16} className="text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-gray-50/50" style={{ minHeight: 0 }}>
              {messages.map((msg, i) => (
                <div key={i}>
                  {msg.from === 'bot' ? (
                    <div className="flex items-end gap-2 mb-3">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shrink-0">
                        <Bot size={14} className="text-white" />
                      </div>
                      <div className="max-w-[85%]">
                        <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100 text-[13px] text-gray-700 space-y-1">
                          {formatText(msg.text)}
                        </div>
                        {msg.suggestions && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {msg.suggestions.map((s, si) => (
                              <button
                                key={si}
                                onClick={() => handleSuggestion(s)}
                                className={`text-[11.5px] font-semibold px-3 py-1.5 rounded-full border transition-all
                                  ${s === 'Chat on WhatsApp'
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                    : 'bg-blue-50 border-blue-100 text-blue-700 hover:bg-blue-100'
                                  }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-end mb-3">
                      <div className="max-w-[80%] bg-gradient-to-br from-blue-600 to-blue-500 text-white text-[13px] px-4 py-3 rounded-2xl rounded-br-sm shadow-sm">
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && <TypingBubble />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips */}
            <div className="px-4 py-2 border-t border-gray-100 bg-white shrink-0">
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.key}
                    onClick={() => sendMessage(chip.label)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors shrink-0"
                  >
                    <chip.icon size={10} />
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-gray-100 bg-white shrink-0">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-50 transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-transparent text-[13px] text-gray-700 placeholder-gray-400 outline-none"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim()}
                  className="w-7 h-7 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 rounded-full flex items-center justify-center transition-colors shrink-0"
                >
                  <Send size={12} className="text-white" />
                </button>
              </div>
              {/* WhatsApp Escalation */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 mt-2 text-[11.5px] font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <MessageCircle size={12} />
                Chat directly on WhatsApp
                <ArrowRight size={10} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── BUTTON ROW: AI + WhatsApp ── */}
      <div className="flex items-center gap-3">

        {/* AI Chat Toggle Button */}
        <div className="relative">
          <AnimatePresence>
            {aiHovered && !chatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 4, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: 4, x: '-50%' }}
                className="absolute bottom-full left-1/2 mb-2 bg-gray-900 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg"
              >
                AI Support
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(prev => !prev)}
            onMouseEnter={() => setAiHovered(true)}
            onMouseLeave={() => setAiHovered(false)}
            className={`w-14 h-14 rounded-full shadow-[0_8px_25px_rgba(37,99,235,0.4)] flex items-center justify-center transition-all relative
              ${chatOpen
                ? 'bg-gradient-to-br from-blue-700 to-blue-500'
                : 'bg-gradient-to-br from-blue-700 to-blue-500'
              }`}
          >
            <AnimatePresence mode="wait">
              {chatOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <ChevronDown size={22} className="text-white" />
                </motion.div>
              ) : (
                <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Sparkles size={22} className="text-white" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Notification dot */}
            {!chatOpen && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
            )}
          </motion.button>
        </div>

        {/* WhatsApp Button */}
        <div className="relative">
          <AnimatePresence>
            {waHovered && (
              <motion.div
                initial={{ opacity: 0, y: 4, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: 4, x: '-50%' }}
                className="absolute bottom-full left-1/2 mb-2 bg-gray-900 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shadow-lg"
              >
                Chat with Visa Support
                <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse ring */}
          <motion.div
            animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-[#25D366]/40"
          />

          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setWaHovered(true)}
            onMouseLeave={() => setWaHovered(false)}
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center"
          >
            {/* WhatsApp SVG */}
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.119.553 4.107 1.523 5.836L.057 23.25a.75.75 0 00.916.916l5.414-1.466A11.948 11.948 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.71 9.71 0 01-4.962-1.362l-.356-.211-3.685.997.997-3.685-.211-.356A9.71 9.71 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
            </svg>
          </motion.a>
        </div>
      </div>
    </div>
  );
}
