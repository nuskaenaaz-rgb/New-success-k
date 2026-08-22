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
  Heart,
  Loader2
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
        source: 'Footer Newsletter Form'
      });
      
      setSubscribed(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 }
      });
      setTimeout(() => {
        setEmail('');
      }, 3000);
    } catch {
      // Fallback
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
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200 relative overflow-hidden pt-16 pb-8">
      {/* Background Subtle Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Newsletter CTA Card */}
        <div className="mb-16 p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-md relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="pricing-badge-artistic mb-3">
                Exclusive Growth Insights
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-2">
                Subscribe to Digital Growth Weekly
              </h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed max-w-xl">
                Get high-converting Meta ad strategies, SEO hacks, and local business growth breakdowns straight from Founder Aftab Hussain.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 animate-in fade-in">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold text-sm">Thank you for subscribing!</p>
                    <p className="text-xs text-emerald-700">Growth insights are on the way to your inbox.</p>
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
                    className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white text-sm transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cta-button-artistic shadow-md disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <NSKLogo variant="light" size="lg" />
            <p className="text-slate-600 text-sm leading-relaxed">
              {COMPANY_INFO.name} is a premier digital marketing & web development agency delivering ROAS-focused ads, high-speed websites, and complete business branding.
            </p>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-violet-600 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-violet-700 font-medium transition-colors">{COMPANY_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <a href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700 font-medium transition-colors">WhatsApp: {COMPANY_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-700 font-medium transition-colors">{COMPANY_INFO.email}</a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs text-slate-500 font-medium">Founder:</span>
              <span className="text-xs font-bold text-slate-900 px-2.5 py-1 rounded-md bg-white border border-slate-200 shadow-sm">
                {COMPANY_INFO.founder}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><button onClick={() => handleLink('home')} className="hover:text-violet-700 font-medium transition-colors">Home</button></li>
              <li><button onClick={() => handleLink('about')} className="hover:text-violet-700 font-medium transition-colors">About Agency</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">All Services</button></li>
              <li><button onClick={() => handleLink('pricing')} className="hover:text-violet-700 font-medium transition-colors">Pricing Packages</button></li>
              <li><button onClick={() => handleLink('portfolio')} className="hover:text-violet-700 font-medium transition-colors">Case Studies</button></li>
              <li><button onClick={() => handleLink('testimonials')} className="hover:text-violet-700 font-medium transition-colors">Client Reviews</button></li>
            </ul>
          </div>

          {/* Col 3: Services Offered */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase">Top Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Meta Facebook & Insta Ads</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Google Ads Management</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Full-Stack Web Development</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Local SEO & Google Maps</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Logo & Brand Identity</button></li>
              <li><button onClick={() => handleLink('services')} className="hover:text-violet-700 font-medium transition-colors">Reels & Video Editing</button></li>
            </ul>
          </div>

          {/* Col 4: Trust Badges & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-slate-900 font-bold text-sm tracking-wider uppercase">Certifications & Legal</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 shadow-sm">
                <Shield className="w-4 h-4 text-violet-600 shrink-0" />
                <span>Meta Certified Ad Specialist</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 shadow-sm">
                <Award className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Google Ads Search & Shopping Certified</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 shadow-sm">
                <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>PageSpeed 95+ Vercel Ready</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-500">
              <button onClick={() => handleLink('privacy-policy')} className="hover:text-slate-900 underline">Privacy Policy</button>
              <span>•</span>
              <button onClick={() => handleLink('terms-conditions')} className="hover:text-slate-900 underline">Terms & Conditions</button>
              <span>•</span>
              <button onClick={() => handleLink('sitemap-robots')} className="hover:text-slate-900 underline">Sitemap & SEO</button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-bounce" />
            <span>for Business Growth by Founder</span>
            <span className="text-slate-900 font-bold">{COMPANY_INFO.founder}</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
