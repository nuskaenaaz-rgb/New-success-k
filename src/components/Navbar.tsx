import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { NSKLogo } from './NSKLogo';
import { COMPANY_INFO } from '../data/agencyData';
import { 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  Sparkles, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentPage, 
  onNavigate,
  onOpenQuoteModal 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-lg shadow-slate-900/5 py-3' 
          : 'bg-white/70 backdrop-blur-md py-4 border-b border-slate-200/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <button 
            onClick={() => handleLinkClick('home')}
            className="text-left focus:outline-none group"
            aria-label="New Success Key Digital Agency Home"
          >
            <NSKLogo variant="full" size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-slate-100/90 backdrop-blur-xl p-1.5 rounded-full border border-slate-200/80 shadow-inner">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3.5 py-1.5 text-xs xl:text-sm font-semibold rounded-full transition-all duration-300 relative ${
                    isActive 
                      ? 'text-violet-700 bg-white shadow-sm border border-violet-100' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions CTA & Quick Contacts */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Phone quick call */}
            <a 
              href={`tel:${COMPANY_INFO.phone}`} 
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-violet-700 border border-slate-200 transition-all group"
              title="Call Us Now"
            >
              <Phone className="w-4 h-4 transition-transform group-hover:scale-110" />
            </a>

            {/* WhatsApp direct chat */}
            <a 
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello New Success Key Digital Agency, I am interested in your digital growth services.')}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200 transition-all group"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
            </a>

            {/* Quote Modal Trigger Button */}
            <button
              onClick={onOpenQuoteModal}
              className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-xs xl:text-sm focus:outline-none shadow-md shadow-violet-500/20"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-amber-500 to-indigo-600 rounded-full animate-spin-slow"></span>
              <span className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-700 text-white transition-colors duration-300 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>Get Free Quote</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenQuoteModal}
              className="px-3.5 py-1.5 text-xs font-bold rounded-full bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-600/20"
            >
              Quote
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white/98 backdrop-blur-2xl border-b border-slate-200 p-6 shadow-2xl transition-all animate-in fade-in slide-in-from-top-4 duration-300 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2 px-3">Navigation Menu</p>
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-violet-50 text-violet-700 border border-violet-200 shadow-sm' 
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-violet-600' : 'text-slate-400'}`} />
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-200 flex flex-col gap-3">
              <a 
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200"
              >
                <Phone className="w-4 h-4 text-violet-600" />
                <span>Call: {COMPANY_INFO.phone}</span>
              </a>

              <a 
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello New Success Key Digital Agency, I would like to enquire about your packages.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Instant WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
