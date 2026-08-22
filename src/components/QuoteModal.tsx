import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import { 
  X, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  Mail, 
  User, 
  DollarSign 
} from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ 
  isOpen, 
  onClose,
  preselectedService 
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || 'Meta Facebook & Instagram Ads');
  const [budget, setBudget] = useState('₹7,999 - ₹14,999/month');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Generate WhatsApp direct text
    const text = `Hello *New Success Key Digital Agency*,

I have submitted a Quote Request from your website:

👤 *Name:* ${name}
📱 *Phone:* ${phone}
✉️ *Email:* ${email}
🎯 *Service Requested:* ${service}
💰 *Target Budget:* ${budget}
💬 *Message:* ${message || 'Please send a customized proposal.'}`;

    setTimeout(() => {
      window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative text-slate-900">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-violet-50 via-slate-50 to-indigo-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-violet-100 border border-violet-200 text-violet-700">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Request Free Strategy Quote</h3>
              <p className="text-xs text-slate-500">Get a customized digital marketing proposal within 2 hours</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">Quote Request Received!</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Thank you <span className="text-violet-700 font-bold">{name}</span>. We are redirecting you to WhatsApp so you can connect directly with Founder <span className="text-amber-600 font-bold">Aftab Hussain</span>.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Your Full Name *</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aftab Hussain"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Phone / WhatsApp Number *</label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 9457113209"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Email & Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="nuskaenaaz@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Primary Service Interested In</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Website Development Package">Website Development Package</option>
                  <option value="Complete Monthly Growth Strategy">Complete Monthly Growth Strategy</option>
                </select>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-slate-700 font-medium mb-1">Target Monthly or Project Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
              >
                <option value="Starter Plan (₹2,999/month)">Starter Plan (₹2,999/month)</option>
                <option value="Business Plan (₹7,999/month)">Business Plan (₹7,999/month)</option>
                <option value="Professional Plan (₹14,999/month)">Professional Plan (₹14,999/month)</option>
                <option value="Premium Growth Plan (₹24,999/month)">Premium Growth Plan (₹24,999/month)</option>
                <option value="Basic Website (₹7,999)">Basic Website (₹7,999)</option>
                <option value="Business Website (₹14,999)">Business Website (₹14,999)</option>
                <option value="Premium Website (₹24,999)">Premium Website (₹24,999)</option>
                <option value="Ecommerce Website (₹39,999+)">Ecommerce Website (₹39,999+)</option>
                <option value="Custom Enterprise Budget">Custom Enterprise Budget</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-slate-700 font-medium mb-1">Tell us about your business goals</label>
              <textarea
                rows={3}
                placeholder="Mention your target audience, website requirements, or questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs"
              ></textarea>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="text-[10px] text-slate-500">⚡ Fast response via WhatsApp & Email</span>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-violet-600/20 transition-all flex items-center gap-2"
              >
                <span>Submit & Connect</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
