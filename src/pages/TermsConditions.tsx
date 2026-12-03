import React from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import { PageRoute } from '../types';
import { ArrowLeft } from 'lucide-react';

interface TermsProps {
  onNavigate: (page: PageRoute) => void;
}

export const TermsConditions: React.FC<TermsProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 bg-white">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#0B1324] hover:text-slate-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </button>

      <div className="border-b border-slate-200 pb-6 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Terms of Service
        </p>
        <h1 className="text-3xl font-extrabold text-[#0B1324]">Terms &amp; Conditions</h1>
        <p className="text-xs text-slate-500">Last updated: July 2026 · {COMPANY_INFO.name}</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">1. Service Agreements</h2>
          <p>
            By hiring {COMPANY_INFO.name} for digital marketing, Meta/Google ads management, SEO, website development, or graphic/video design, you agree to the scope and pricing outlined in your selected proposal or package agreement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">2. Ad Spend &amp; Billing</h2>
          <p>
            Paid advertising campaign spend (Meta Ads budget, Google PPC budget) is billed directly to the client&apos;s payment card attached to their respective ad manager account, separate from agency management retainer fees.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">
            3. Intellectual Property Rights
          </h2>
          <p>
            Upon full payment settlement, all final website source code, vector logos, graphic assets, and video edits created for the client become 100% the intellectual property of the client.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">4. Guarantee Disclaimer</h2>
          <p>
            While {COMPANY_INFO.name} adheres to high-performing ad funnels and CRO best practices, overall market conversions depend on product offer fit, third-party pricing, and geographical market forces.
          </p>
        </section>
      </div>
    </div>
  );
};
