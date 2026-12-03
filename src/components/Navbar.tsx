import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { NSKLogo } from './NSKLogo';
import { COMPANY_INFO } from '../data/agencyData';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenQuoteModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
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
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_30px_-14px_rgba(11,19,36,0.1)] py-3'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="text-left focus:outline-none group shrink-0 cursor-pointer"
            aria-label="New Success Key Digital Agency Home"
          >
            <NSKLogo variant="full" size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-3 py-2 text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#0B1324]'
                      : 'text-slate-500 hover:text-[#0B1324]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#0B1324] via-slate-500 to-[#0B1324]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Compact Desktop Nav (lg to xl) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex xl:hidden items-center gap-0.5"
          >
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-2 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#0B1324]'
                      : 'text-slate-500 hover:text-[#0B1324]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-2 right-2 h-[2px] rounded-full bg-[#0B1324]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions CTA & Quick Contacts */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Phone Quick Call */}
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-[#0B1324] border border-slate-200/90 transition-colors"
              title="Call Us Now"
              aria-label="Call New Success Key Digital Agency"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* WhatsApp Direct Chat */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello New Success Key Digital Agency, I am interested in your digital growth services.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-700 border border-emerald-200/80 transition-colors"
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Primary Metallic Gradient Quote CTA */}
            <button
              onClick={onOpenQuoteModal}
              className="cta-button-artistic !py-2.5 !px-5 !text-xs whitespace-nowrap cursor-pointer group"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenQuoteModal}
              className="sm:hidden px-3.5 py-2 text-xs font-bold rounded-lg bg-[#0B1324] hover:bg-[#162238] text-white shadow-sm cursor-pointer"
            >
              Quote
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-[#0B1324] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bg-white/98 backdrop-blur-2xl border-b border-slate-200 p-6 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5">
            <p className="text-[11px] font-bold tracking-[0.18em] text-slate-400 uppercase mb-2 px-3">
              Navigation
            </p>
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1324] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#0B1324] hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? 'text-slate-300' : 'text-slate-400'}`}
                  />
                </button>
              );
            })}

            <div className="pt-4 mt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-50 text-[#0B1324] text-xs font-bold border border-slate-200"
              >
                <Phone className="w-4 h-4 text-slate-600" />
                <span>Call: {COMPANY_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello New Success Key Digital Agency, I would like to enquire about your packages.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200"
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
