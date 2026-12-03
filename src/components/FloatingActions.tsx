import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import {
  MessageCircle,
  Phone,
  ArrowUp,
  X,
  Send,
  User,
  Mail,
} from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [waModalOpen, setWaModalOpen] = useState(false);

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

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMsg
    )}`;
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
            className="p-3 rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0B1324] border border-slate-200 shadow-lg transition-all duration-200 hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
            title="Back to top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating Call Button (Dark Navy & Brushed Silver Ring) */}
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="p-3.5 rounded-full bg-[#0B1324] hover:bg-[#162238] text-white border border-slate-500/40 shadow-xl shadow-[#0B1324]/25 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center pointer-events-auto group relative"
          title="Direct Phone Call"
          aria-label="Direct Phone Call"
        >
          <Phone className="w-5 h-5 text-slate-100" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-white text-[#0B1324] text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200 shadow-md pointer-events-none">
            Call {COMPANY_INFO.phone}
          </span>
        </a>

        {/* Floating WhatsApp Button */}
        <button
          onClick={() => setWaModalOpen(true)}
          className="p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xl shadow-emerald-700/25 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center pointer-events-auto relative group cursor-pointer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white relative z-10" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-white text-emerald-800 text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200 shadow-md pointer-events-none">
            Instant WhatsApp Chat
          </span>
        </button>
      </div>

      {/* Interactive WhatsApp Form Modal */}
      {waModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1324]/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative text-[#0B1324]">
            {/* Header */}
            <div className="p-6 bg-[#F7F8FA] border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1324]">
                    WhatsApp Direct Booking
                  </h3>
                  <p className="text-xs text-slate-600">
                    Instant response from Founder Aftab Hussain
                  </p>
                </div>
              </div>

              <button
                onClick={() => setWaModalOpen(false)}
                aria-label="Close WhatsApp modal"
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-[#0B1324] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSendWhatsApp} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">Your Name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aftab Hussain"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">
                    Select Service
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Complete Growth Consultation">Complete Growth Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-semibold mb-1.5 flex items-center justify-between">
                  <span>Estimated Budget Range</span>
                  <span className="text-[#0B1324] font-bold font-mono-num">{budget}</span>
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                >
                  <option value="₹2,999 - ₹7,999">Starter (₹2,999 - ₹7,999)</option>
                  <option value="₹7,999 - ₹15,000">Business (₹7,999 - ₹15,000)</option>
                  <option value="₹15,000 - ₹25,000">Pro Growth (₹15,000 - ₹25,000)</option>
                  <option value="₹25,000+">Enterprise Custom (₹25,000+)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1.5">
                  Project Details or Goal
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your project, website goals, or ad targets..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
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
