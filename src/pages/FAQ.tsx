import React, { useState } from 'react';
import { FAQS } from '../data/agencyData';
import { PageRoute } from '../types';
import { ChevronDown, Search, HelpCircle, Send } from 'lucide-react';

interface FAQProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Clear Answers
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            Frequently Asked <span className="text-metallic-accent">Questions</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need to know about our digital marketing packages, web development workflow, and ad budget guidelines.
          </p>
        </div>
      </section>

      {/* Search Input */}
      <section className="max-w-2xl mx-auto px-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions e.g. Meta ads, website time, pricing..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white text-xs sm:text-sm shadow-xs transition-colors"
          />
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl bg-white border overflow-hidden transition-all shadow-xs ${
                isOpen ? 'border-[#0B1324]' : 'border-slate-200/90 hover:border-slate-400'
              }`}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1324] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-[#0B1324]' : 'text-slate-400'
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 mt-1">
                  <p className="pt-4">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Still Have Questions CTA */}
      <section className="max-w-2xl mx-auto px-4 text-center">
        <div className="p-8 rounded-3xl bg-[#F7F8FA] border border-slate-200/90 space-y-4 shadow-xs">
          <HelpCircle className="w-8 h-8 text-[#0B1324] mx-auto" />
          <h3 className="text-xl font-extrabold text-[#0B1324]">
            Have a specific question not listed here?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Connect directly with Founder Aftab Hussain for immediate assistance.
          </p>
          <button
            onClick={onOpenQuoteModal}
            className="cta-button-artistic !py-3 !px-7 !text-xs inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Ask Us Anything</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
