import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import { submitInquiry } from '../services/emailService';
import { 
  X, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  Mail, 
  User, 
  Loader2,
  AlertCircle,
  MessageCircle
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

  // Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const result = await submitInquiry({
        name,
        phone,
        email,
        whatsapp: phone,
        service,
        budget,
        message,
        formType: 'modal_quote',
        source: 'Quote Modal Popup'
      });

      if (result.success) {
        setSubmitStatus('success');
        setStatusMessage(result.message || 'Thank you! Your quote request has been submitted successfully. Our team will contact you shortly.');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        // Clear fields on genuine success
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setSubmitStatus('error');
        setStatusMessage(result.message || 'We couldn\'t submit your inquiry right now. Please try again or contact us on WhatsApp.');
      }
    } catch (err: any) {
      setSubmitStatus('error');
      setStatusMessage('We couldn\'t submit your inquiry right now. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppFallback = () => {
    const text = `Hello *New Success Key Digital Agency*,

I am requesting a Proposal / Quote from your website:
👤 *Name:* ${name || 'Inquiring Client'}
📱 *Phone:* ${phone || 'Not provided'}
✉️ *Email:* ${email || 'Not provided'}
🎯 *Service Requested:* ${service}
💰 *Target Budget:* ${budget}
💬 *Message:* ${message || 'Please send a customized proposal.'}`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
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
        {submitStatus === 'success' ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">Quote Request Submitted!</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              {statusMessage}
            </p>
            <p className="text-[11px] text-slate-500">
              Notification sent to <strong className="text-slate-700">{COMPANY_INFO.email}</strong>.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-2">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Now</span>
              </a>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            {submitStatus === 'error' && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 space-y-2 text-xs animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-rose-900">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Submission Notice</span>
                </div>
                <p>{statusMessage}</p>
                <button
                  type="button"
                  onClick={handleWhatsAppFallback}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send on WhatsApp Instead</span>
                </button>
              </div>
            )}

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
                    disabled={isSubmitting}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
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
                    disabled={isSubmitting}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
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
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-1">Primary Service Interested In</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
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
                disabled={isSubmitting}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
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
                disabled={isSubmitting}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-xs disabled:opacity-50"
              ></textarea>
            </div>

            {/* Action buttons */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-500">⚡ Delivers to {COMPANY_INFO.email}</span>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-violet-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Quote Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
