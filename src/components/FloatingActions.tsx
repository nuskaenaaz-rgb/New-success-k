import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import { 
  MessageCircle, 
  Phone, 
  ArrowUp, 
  X, 
  Send, 
  User, 
  Mail
} from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);

  // Quick WhatsApp form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState('Meta Facebook Ads');
  const [budget, setBudget] = useState('₹7,999 - ₹15,000');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formattedMsg = `Hello *New Success Key Digital Agency*,

I would like to inquire about your services:

👤 *Customer Name:* ${name || 'Prospective Client'}
📱 *Phone:* ${phone || 'Not provided'}
✉️ *Email:* ${email || 'Not provided'}
🎯 *Selected Service:* ${selectedService}
💰 *Estimated Budget:* ${budget}
💬 *Message:* ${message || 'Please send me complete details and pricing proposal.'}`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(formattedMsg)}`;
    window.open(waUrl, '_blank');
    setWaModalOpen(false);
  };

  return (
    <>
      {/* Floating Action Buttons Container */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-violet-700 border border-slate-200 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 pointer-events-auto"
            title="Back to top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="p-3.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white shadow-xl shadow-violet-600/30 backdrop-blur-md transition-all duration-300 hover:scale-110 flex items-center justify-center pointer-events-auto group relative"
          title="Direct Phone Call"
          aria-label="Direct Phone Call"
        >
          <Phone className="w-5 h-5 animate-pulse" />
          <span className="absolute right-full mr-3 px-3 py-1 rounded-lg bg-white text-slate-900 text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200 shadow-md">
            Call +91 9457113209
          </span>
        </a>

        {/* Floating WhatsApp Button */}
        <button
          onClick={() => setWaModalOpen(true)}
          className="p-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-2xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 flex items-center justify-center pointer-events-auto relative group"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30"></span>
          <MessageCircle className="w-6 h-6 fill-white relative z-10" />
          <span className="absolute right-full mr-3 px-3 py-1 rounded-lg bg-white text-emerald-800 text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200 shadow-md">
            Instant WhatsApp Chat
          </span>
        </button>

      </div>

      {/* Interactive WhatsApp Popover / Form Modal */}
      {waModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative text-slate-900">
            
            {/* Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700">
                  <MessageCircle className="w-6 h-6 fill-emerald-600/20" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span>WhatsApp Direct Booking</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </h3>
                  <p className="text-xs text-slate-600">Instant response from Founder Aftab Hussain</p>
                </div>
              </div>

              <button 
                onClick={() => setWaModalOpen(false)}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSendWhatsApp} className="p-6 space-y-4 text-xs">
              
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Your Name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aftab Hussain"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Email & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Select Service</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Complete Growth Consultation">Complete Growth Consultation</option>
                  </select>
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-slate-700 font-medium mb-1 flex items-center justify-between">
                  <span>Estimated Budget Range</span>
                  <span className="text-emerald-700 font-bold">{budget}</span>
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                >
                  <option value="₹2,999 - ₹7,999">Starter (₹2,999 - ₹7,999)</option>
                  <option value="₹7,999 - ₹15,000">Business (₹7,999 - ₹15,000)</option>
                  <option value="₹15,000 - ₹25,000">Pro Growth (₹15,000 - ₹25,000)</option>
                  <option value="₹25,000+">Enterprise Custom (₹25,000+)</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-700 font-medium mb-1">Project Details or Goal</label>
                <textarea
                  rows={2}
                  placeholder="Describe your project, website goals, or ad targets..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white text-xs"
                ></textarea>
              </div>

              {/* Submit to WhatsApp */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Open WhatsApp Chat Now</span>
              </button>

              <p className="text-[10px] text-center text-slate-500">
                Direct WhatsApp link opens automatically with your pre-filled details.
              </p>

            </form>

          </div>
        </div>
      )}
    </>
  );
};
