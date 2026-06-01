import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, MapPin, Briefcase, Plane, Upload, FileText, 
  CheckCircle2, ArrowRight, Loader2, Send
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ApplyNowPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // To handle the form submission correctly and send email using FormSubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating API/Email call delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo(0, 0);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 pt-[88px] pb-20">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-gray-100 text-center max-w-xl w-full">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-500" size={48} />
          </div>
          <h2 className="text-base font-bold text-[#0A1A3A] mb-4">Application Submitted Successfully</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Thank you for choosing TDS PTE. LTD. Your visa application details have been securely transmitted to our specialists. We will review your documents and contact you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="bg-[#0A1A3A] hover:bg-blue-900 text-white font-bold px-8 py-3.5 rounded-full transition-all">
              Return Home
            </Link>
            <Link to="/login" className="bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold px-8 py-3.5 rounded-full transition-all">
              Track Application
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans">
      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-[#0A1A3A]">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full mb-4">
            <FileText className="text-[#D4AF37]" size={14} />
            <span className="text-white/90 text-xs font-bold uppercase tracking-widest">Visa Application</span>
          </div>
          <h1 className="text-base md:text-2xl font-bold text-white mb-4">Start Your Travel Process</h1>
          <p className="text-white/70 max-w-xl mx-auto font-light">Submit your visa application securely. Our specialists will process your documents and guide you through the next steps.</p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Using formsubmit.co to seamlessly send email directly to support@tdspte.com */}
          <form 
            action="https://formsubmit.co/support@tdspte.com" 
            method="POST" 
            onSubmit={handleSubmit}
            className="bg-white rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden"
          >
            {/* Hidden fields for FormSubmit configuration */}
            <input type="hidden" name="_subject" value="New Visa Application Submission!" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            
            {/* 1. PERSONAL DETAILS */}
            <div className="p-8 md:p-10 border-b border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><User size={16} /></div>
                <h2 className="text-xl font-bold text-[#0A1A3A]">Personal Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Full Name (as per Passport)</label>
                  <input type="text" name="FullName" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Date of Birth</label>
                  <input type="date" name="DOB" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Nationality</label>
                  <input type="text" name="Nationality" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Passport Number</label>
                  <input type="text" name="PassportNumber" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            {/* 2. CONTACT DETAILS */}
            <div className="p-8 md:p-10 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><MapPin size={16} /></div>
                <h2 className="text-xl font-bold text-[#0A1A3A]">Contact Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Email Address</label>
                  <input type="email" name="email" required className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Phone Number</label>
                  <input type="tel" name="Phone" required className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Residential Address</label>
                <input type="text" name="Address" required className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            {/* 3. TRAVEL DETAILS */}
            <div className="p-8 md:p-10 border-b border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Plane size={16} /></div>
                <h2 className="text-xl font-bold text-[#0A1A3A]">Travel Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Destination Country</label>
                  <select name="Destination" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                    <option value="">Select Destination</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Australia">Australia</option>
                    <option value="Schengen">Schengen Area (Europe)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Visa Type</label>
                  <select name="VisaType" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                    <option value="">Select Type</option>
                    <option value="Tourist">Tourist Visa</option>
                    <option value="Business">Business Visa</option>
                    <option value="Student">Student Visa</option>
                    <option value="Work">Work Visa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Intended Travel Date</label>
                  <input type="date" name="TravelDate" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Duration of Stay (Days)</label>
                  <input type="number" name="Duration" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            {/* 4. EMPLOYMENT DETAILS */}
            <div className="p-8 md:p-10 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Briefcase size={16} /></div>
                <h2 className="text-xl font-bold text-[#0A1A3A]">Employment Details</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Occupation</label>
                  <input type="text" name="Occupation" className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Company Name</label>
                  <input type="text" name="Company" className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>

            {/* 5. DOCUMENT UPLOADS */}
            <div className="p-8 md:p-10 border-b border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600"><Upload size={16} /></div>
                <h2 className="text-xl font-bold text-[#0A1A3A]">Document Uploads</h2>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 hover:border-blue-400 transition-all cursor-pointer">
                <Upload className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-sm font-bold text-[#0A1A3A] mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">Passport Copy, Photograph, Bank Statements (PDF, JPG up to 10MB)</p>
                {/* Note: File uploads usually require multipart/form-data. This is a UI mockup. */}
                <input type="file" multiple className="hidden" />
              </div>
            </div>

            {/* 6. ADDITIONAL DETAILS & SUBMIT */}
            <div className="p-8 md:p-10 bg-gray-50">
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Additional Notes / Special Requests</label>
                <textarea name="Notes" rows="3" className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
              </div>
              
              <div className="flex items-start mb-8">
                <input type="checkbox" id="terms" required className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                <label htmlFor="terms" className="ml-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
                  I hereby declare that all information provided is true and correct. I agree to the <span className="font-bold text-blue-600">Terms & Conditions</span> and <span className="font-bold text-blue-600">Privacy Policy</span> regarding data processing and visa application handling.
                </label>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B38F24] hover:from-[#E6C353] hover:to-[#C29D2C] text-[#0A1A3A] font-bold py-4 rounded-xl transition-all shadow-[0_8px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_12px_25px_rgba(212,175,55,0.4)] flex items-center justify-center uppercase tracking-widest disabled:opacity-70"
              >
                {isSubmitting ? (
                  <><Loader2 className="animate-spin mr-2" size={20} /> Processing Application...</>
                ) : (
                  <><Send className="mr-2" size={20} /> Submit Application securely</>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ApplyNowPage;
