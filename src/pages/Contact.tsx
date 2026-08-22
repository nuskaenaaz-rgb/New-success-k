import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import { PageRoute } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock
} from 'lucide-react';

interface ContactProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [formType, setFormType] = useState<'inquiry' | 'quote' | 'consultation'>('inquiry');
  
  // Form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Meta Facebook Ads');
  const [budget, setBudget] = useState('₹7,999 - ₹15,000');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 }
    });

    const msg = `Hello *New Success Key Digital Agency*,

Form Type: *${formType.toUpperCase()} FORM*

👤 *Name:* ${name}
📱 *Phone:* ${phone}
✉️ *Email:* ${email}
🎯 *Service:* ${service}
💰 *Budget:* ${budget}
💬 *Message:* ${message || 'I would like to schedule a strategy call.'}`;

    setTimeout(() => {
      window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    }, 1200);
  };

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold inline-block">
            Direct Leadership Access
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">New Success Key Digital Agency</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Get in touch directly with Founder <strong className="text-slate-900">Aftab Hussain (Mohammed Kasim)</strong>. We are ready to launch your digital growth strategy.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Founder Card */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Founder Profile Card with Light Frame */}
            <div className="relative group rounded-3xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-violet-200 shadow-sm shrink-0 bg-slate-100">
                  <img 
                    src={COMPANY_INFO.founderImage} 
                    alt={COMPANY_INFO.founder} 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== COMPANY_INFO.founderImageFallback) {
                        target.src = COMPANY_INFO.founderImageFallback;
                      }
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{COMPANY_INFO.founder}</h3>
                  <p className="text-xs text-violet-700 font-bold">{COMPANY_INFO.founderTitle}</p>
                  <p className="text-[11px] text-slate-500 mt-1">Direct Lead Strategy & Accounts</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-sm transition"
                >
                  WhatsApp Direct
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs text-center border border-slate-200 hover:bg-slate-200 transition"
                >
                  Direct Call
                </a>
              </div>
            </div>

            {/* Address & Contact Details Box */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Agency Coordinates</h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Office Address</span>
                    <span className="text-slate-800 font-medium">{COMPANY_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700 shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Phone / WhatsApp</span>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-slate-800 font-bold hover:text-violet-700 transition">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Business Email</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-800 font-bold hover:text-amber-700 transition">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold">Working Hours</span>
                    <span className="text-slate-800 font-medium">Monday - Saturday: 09:00 AM - 08:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm h-64">
              <iframe 
                src={COMPANY_INFO.googleMapsEmbed} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                title="NSK Digital Agency Location Map"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Live Form Tabs */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            
            {/* Form Type Tabs */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setFormType('inquiry')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  formType === 'inquiry' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Inquiry Form
              </button>

              <button
                type="button"
                onClick={() => setFormType('quote')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  formType === 'quote' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Quote Request
              </button>

              <button
                type="button"
                onClick={() => setFormType('consultation')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  formType === 'consultation' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Free Consultation
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="text-2xl font-black text-slate-900">Message Dispatched!</h3>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Connecting you with Founder Aftab Hussain on WhatsApp now...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Aftab Hussain"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9457113209"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="nuskaenaaz@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Service Selection</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Complete Digital Strategy">Complete Digital Strategy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Budget Allocation</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                  >
                    <option value="₹2,999 - ₹7,999/month">Starter Budget (₹2,999 - ₹7,999/mo)</option>
                    <option value="₹7,999 - ₹15,000/month">Business Growth (₹7,999 - ₹15,000/mo)</option>
                    <option value="₹15,000 - ₹25,000/month">Pro Scale (₹15,000 - ₹25,000/mo)</option>
                    <option value="₹25,000+/month">Enterprise Custom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Message / Project Goals</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your business, target audience, or current ad challenges..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4 fill-white" />
                  <span>Submit & Launch WhatsApp Connect</span>
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};
