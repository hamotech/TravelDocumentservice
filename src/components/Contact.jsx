import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, MapPin, Send, Clock } from 'lucide-react';

const ContactInfo = ({ icon: Icon, title, content, href }) => (
  <a 
    href={href}
    className="flex items-start space-x-6 p-8 bg-white border border-gray-100 rounded-[2rem] hover:border-accent-yellow/50 transition-all duration-500 group shadow-sm hover:shadow-xl"
  >
    <div className="w-14 h-14 bg-primary-blue/5 rounded-2xl flex items-center justify-center group-hover:bg-primary-blue transition-colors duration-500 shrink-0">
      <Icon className="text-primary-blue group-hover:text-accent-yellow transition-colors duration-500" size={28} />
    </div>
    <div>
      <h4 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{title}</h4>
      <p className="text-primary-blue font-bold text-xl">{content}</p>
    </div>
  </a>
);

const Contact = () => {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[2rem] lg:rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-2xl shadow-primary-blue/5 border border-white"
          >
            <h3 className="text-2xl md:text-xl font-bold text-primary-blue mb-3">Start Your <span className="text-accent-yellow font-['Playfair_Display'] italic">Journey</span></h3>
            <p className="text-gray-500 mb-8 md:mb-12 text-base md:text-lg">Send us a message and our expert consultants will get back to you within 2 business hours.</p>
            
            <form action="https://formsubmit.co/support@tdspte.com" method="POST" className="space-y-8">
              <input type="hidden" name="_subject" value="New Contact Inquiry!" />
              <input type="hidden" name="_captcha" value="false" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-primary-blue/60 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    type="text" 
                    name="FullName"
                    required
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-primary-blue focus:ring-2 focus:ring-accent-yellow/20 focus:bg-white outline-none transition-all font-medium" 
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-primary-blue/60 uppercase tracking-widest ml-1">Corporate Email</label>
                  <input 
                    type="email" 
                    name="Email"
                    required
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-primary-blue focus:ring-2 focus:ring-accent-yellow/20 focus:bg-white outline-none transition-all font-medium" 
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-primary-blue/60 uppercase tracking-widest ml-1">Requested Service</label>
                <select name="Service" required className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-primary-blue focus:ring-2 focus:ring-accent-yellow/20 focus:bg-white outline-none transition-all font-bold">
                  <option value="Visa Processing">Visa Processing</option>
                  <option value="Passport Assistance">Passport Assistance</option>
                  <option value="Business Travel Documentation">Business Travel Documentation</option>
                  <option value="Immigration Consultation">Immigration Consultation</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-primary-blue/60 uppercase tracking-widest ml-1">How can we help?</label>
                <textarea 
                  name="Message"
                  rows="4" 
                  required
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-primary-blue focus:ring-2 focus:ring-accent-yellow/20 focus:bg-white outline-none transition-all font-medium" 
                  placeholder="Describe your requirements..."
                ></textarea>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-xs text-blue-700">
                🔒 Your information is securely processed and used solely for travel documentation and support purposes.
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" id="contact-consent" name="Privacy Consent" required className="w-4 h-4 mt-0.5 rounded accent-blue-600 shrink-0" />
                <label htmlFor="contact-consent" className="text-xs text-gray-500 cursor-pointer">
                  I agree to the <a href="/privacy-policy" className="text-blue-600 hover:underline font-semibold">Privacy Policy</a> and consent to the processing of my submitted information.
                </label>
              </div>
              <button type="submit" className="btn-primary w-full py-5 text-xl flex items-center justify-center space-x-3 shadow-xl shadow-accent-yellow/30">
                <span>Send Inquiry</span>
                <Send size={22} />
              </button>
            </form>
          </motion.div>

          {/* Right Side: Contact Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="grid grid-cols-1 gap-6">
              <ContactInfo 
                icon={Phone} 
                title="Singapore Office" 
                content="+65 6XXX XXXX" 
                href="tel:+6560000000" 
              />
              <ContactInfo 
                icon={MessageSquare} 
                title="WhatsApp Support" 
                content="+65 8XXX XXXX" 
                href="https://wa.me/6580000000" 
              />
              <ContactInfo 
                icon={Mail} 
                title="Email Inquiry" 
                content="info@tds.com.sg" 
                href="mailto:info@tds.com.sg" 
              />
            </div>
            
            <div className="bg-primary-blue p-10 rounded-[3rem] text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full" />
               <h4 className="text-2xl font-bold mb-6 flex items-center">
                  <Clock className="mr-3 text-accent-yellow" size={24} />
                  Office Hours
               </h4>
               <ul className="space-y-4 opacity-80 text-sm">
                  <li className="flex justify-between border-b border-white/10 pb-2">
                     <span>Monday - Friday</span>
                     <span className="font-bold">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                     <span>Saturday</span>
                     <span className="font-bold">9:00 AM - 1:00 PM</span>
                  </li>
                  <li className="flex justify-between text-accent-yellow font-bold">
                     <span>Sunday & PH</span>
                     <span>Closed</span>
                  </li>
               </ul>
            </div>

            {/* Map Embed */}
            <div className="h-64 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white grayscale-[50%] hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.1633519355!2d103.8448!3d1.2838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da190d2d31f113%3A0xedc3bb2dd051944!2sSingapore!5e0!3m2!1sen!2ssg!4v1625647546123!5m2!1sen!2ssg" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
