import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PageRoute } from '../types';
import { NSKLogo } from './NSKLogo';
import { COMPANY_INFO } from '../data/agencyData';
import { submitInquiry } from '../services/emailService';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  Shield,
  Award,
  Globe,
  Loader2,
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await submitInquiry({
        name: 'Newsletter Subscriber',
        email: email,
        service: 'Digital Growth Weekly Newsletter',
        message: `New subscriber joined the newsletter: ${email}`,
        formType: 'newsletter',
        source: 'Footer Newsletter Form',
      });

      setSubscribed(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.8 },
      });
      setTimeout(() => {
        setEmail('');
      }, 3000);
    } catch {
      setSubscribed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLink = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1324] text-slate-300 border-t border-slate-800/80 relative overflow-hidden pt-16 pb-10">
      {/* Subtle Brushed Metallic Top Accent Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-400/50 to-transparent pointer-events-none" />

      {/* Soft Diffused Silver Ambient Lighting */}
      <div className="absolute top-0 left-1/4 w-[420px] h-[420px] bg-slate-400/[0.05] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[380px] h-[380px] bg-slate-300/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter Executive Panel */}
        <div className="mb-16 p-8 sm:p-10 rounded-3xl bg-[#111C33]/90 border border-white/10 shadow-2xl shadow-black/25 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300 border border-white/15 bg-white/5 px-3 py-1.5 rounded-lg mb-3">
                Exclusive Growth Insights
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Subscribe to Digital Growth Weekly
              </h3>
              <p className="mt-2.5 text-slate-300/90 text-sm leading-relaxed max-w-xl">
                Get high-converting Meta ad strategies, SEO hacks, and local business growth breakdowns straight from Founder Aftab Hussain.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-200 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-sm text-white">Thank you for subscribing!</p>
                    <p className="text-xs text-emerald-200/80">
                      Growth insights are on the way to your inbox.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your business email"
                    required
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-3.5 rounded-xl bg-[#0B1324] border border-white/15 text-white placeholder-slate-400 focus:outline-none focus:border-slate-300 text-sm transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-white via-slate-100 to-slate-200 hover:from-white hover:to-white text-[#0B1324] font-extrabold text-xs tracking-wide transition-all shadow-lg shadow-black/25 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2 shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <NSKLogo variant="dark" size="lg" />
            <p className="text-slate-300/85 text-sm leading-relaxed">
              {COMPANY_INFO.name} is a premier digital marketing &amp; web development agency delivering ROAS-focused ads, high-speed websites, and complete business branding.
            </p>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="hover:text-white font-medium transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 font-medium transition-colors"
                >
                  WhatsApp: {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white font-medium transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-slate-400 font-medium">Founder:</span>
              <span className="text-xs font-bold text-white px-3 py-1 rounded-lg bg-white/10 border border-white/15">
                {COMPANY_INFO.founder}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-xs tracking-[0.16em] uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300/90">
              <li>
                <button
                  onClick={() => handleLink('home')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('about')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  About Agency
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  All Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('pricing')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Pricing Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('portfolio')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('testimonials')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Client Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Offered */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-xs tracking-[0.16em] uppercase">
              Top Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300/90">
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Meta Facebook &amp; Insta Ads
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Google Ads Management
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Full-Stack Web Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Local SEO &amp; Google Maps
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Logo &amp; Brand Identity
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-white font-medium transition-colors cursor-pointer"
                >
                  Reels &amp; Video Editing
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust Badges & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-xs tracking-[0.16em] uppercase">
              Certifications &amp; Legal
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200">
                <Shield className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Meta Certified Ad Specialist</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200">
                <Award className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Google Ads Search &amp; Shopping Certified</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200">
                <Globe className="w-4 h-4 text-slate-300 shrink-0" />
                <span>PageSpeed 95+ Vercel Ready</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-400">
              <button
                onClick={() => handleLink('privacy-policy')}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-slate-600">·</span>
              <button
                onClick={() => handleLink('terms-conditions')}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span className="text-slate-600">·</span>
              <button
                onClick={() => handleLink('sitemap-robots')}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Sitemap &amp; SEO
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Engineered for Measurable Business Growth · Founder</span>
            <span className="text-white font-bold">{COMPANY_INFO.founder}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
