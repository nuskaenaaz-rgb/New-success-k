import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO, SERVICES } from '../data/agencyData';
import { PageRoute } from '../types';
import { submitInquiry } from '../services/emailService';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Loader2,
  AlertCircle,
  MessageCircle,
  Lock,
} from 'lucide-react';

interface ContactProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  void onOpenQuoteModal;
  const [formType, setFormType] = useState<'inquiry' | 'quote' | 'consultation'>('inquiry');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Meta Facebook Ads');
  const [budget, setBudget] = useState('₹7,999 - ₹15,000');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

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
        formType,
        source: 'Contact Page - Form',
      });

      if (result.success) {
        setSubmitStatus('success');
        setStatusMessage(
          result.message ||
            'Thank you! Your inquiry has been submitted successfully. Our team will contact you shortly.'
        );
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
        });
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setSubmitStatus('error');
        setStatusMessage(
          result.message ||
            "We couldn't submit your inquiry right now. Please try again or contact us on WhatsApp."
        );
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        "We couldn't submit your inquiry right now. Please try again or contact us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = () => {
    const msg = `Hello *New Success Key Digital Agency*,

Form Type: *${formType.toUpperCase()}*
👤 *Name:* ${name || 'Inquiring Client'}
📱 *Phone:* ${phone || 'Not provided'}
✉️ *Email:* ${email || 'Not provided'}
🎯 *Service:* ${service}
💰 *Budget:* ${budget}
💬 *Message:* ${message || 'I would like to discuss my digital growth requirements.'}`;

    window.open(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Direct Leadership Access
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            Contact{' '}
            <span className="text-metallic-accent">New Success Key Digital Agency</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Get in touch directly with Founder{' '}
            <strong className="text-[#0B1324]">Aftab Hussain (Mohammed Kasim)</strong>. We are ready to launch your digital growth strategy.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Founder Card */}
          <div className="lg:col-span-5 space-y-7">
            {/* Founder Profile Card */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 shadow-xs shrink-0 bg-slate-100">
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
                  <h3 className="text-lg font-extrabold text-[#0B1324]">{COMPANY_INFO.founder}</h3>
                  <p className="text-xs text-slate-600 font-semibold">
                    {COMPANY_INFO.founderTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Direct Lead Strategy &amp; Accounts
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center shadow-xs transition flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Direct</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex-1 py-2.5 rounded-xl bg-[#F7F8FA] text-[#0B1324] font-bold text-xs text-center border border-slate-200 hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Address & Contact Details Box */}
            <div className="p-8 rounded-3xl bg-[#F7F8FA] border border-slate-200/90 space-y-6">
              <h3 className="text-lg font-extrabold text-[#0B1324]">Agency Coordinates</h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-bold">
                      Office Address
                    </span>
                    <span className="text-slate-800 font-medium">{COMPANY_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-bold">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="text-[#0B1324] font-bold hover:text-slate-600 transition font-mono-num"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-bold">
                      Business Email
                    </span>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#0B1324] font-bold hover:text-slate-600 transition"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-bold">
                      Working Hours
                    </span>
                    <span className="text-slate-800 font-medium">
                      Monday - Saturday: 09:00 AM - 08:00 PM IST
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs h-64">
              <iframe
                src={COMPANY_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="NSK Digital Agency Location Map"
              />
            </div>
          </div>

          {/* Right Column: Live Inquiry / Quote / Consultation Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-[0_14px_40px_-20px_rgba(11,19,36,0.1)] space-y-6">
            {/* Form Type Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F7F8FA] border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setFormType('inquiry');
                  setSubmitStatus('idle');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  formType === 'inquiry'
                    ? 'bg-[#0B1324] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1324]'
                }`}
              >
                Inquiry Form
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormType('quote');
                  setSubmitStatus('idle');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  formType === 'quote'
                    ? 'bg-[#0B1324] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1324]'
                }`}
              >
                Quote Request
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormType('consultation');
                  setSubmitStatus('idle');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  formType === 'consultation'
                    ? 'bg-[#0B1324] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1324]'
                }`}
              >
                Free Consultation
              </button>
            </div>

            {/* Error Banner if submission failed */}
            {submitStatus === 'error' && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-rose-900">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Submission Notice</span>
                </div>
                <p>{statusMessage}</p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp Instead</span>
                  </button>
                </div>
              </div>
            )}

            {/* Success State */}
            {submitStatus === 'success' ? (
              <div className="p-8 text-center space-y-5 bg-emerald-50/50 rounded-2xl border border-emerald-200">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-[#0B1324]">
                    Inquiry Delivered Successfully!
                  </h3>
                  <p className="text-slate-700 text-xs sm:text-sm max-w-md mx-auto">
                    {statusMessage}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    A confirmation email notification has been dispatched to our growth team at{' '}
                    <strong className="text-[#0B1324]">{COMPANY_INFO.email}</strong>.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitStatus('idle')}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aftab Hussain"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9457113209"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1.5">
                      Service Selection
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Complete Digital Strategy">Complete Digital Strategy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">
                    Budget Allocation
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                  >
                    <option value="₹2,999 - ₹7,999/month">
                      Starter Budget (₹2,999 - ₹7,999/mo)
                    </option>
                    <option value="₹7,999 - ₹15,000/month">
                      Business Growth (₹7,999 - ₹15,000/mo)
                    </option>
                    <option value="₹15,000 - ₹25,000/month">
                      Pro Scale (₹15,000 - ₹25,000/mo)
                    </option>
                    <option value="₹25,000+/month">Enterprise Custom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">
                    Message / Project Goals *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your business, target audience, or current ad challenges..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs disabled:opacity-50"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cta-button-artistic w-full !py-4 !text-xs sm:!text-sm disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {formType === 'inquiry' && 'Submit Inquiry'}
                          {formType === 'quote' && 'Request Official Quote'}
                          {formType === 'consultation' && 'Book Free Strategy Call'}
                        </span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Safe &amp; confidential submission</span>
                    </span>
                    <span>Direct recipient: {COMPANY_INFO.email}</span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
