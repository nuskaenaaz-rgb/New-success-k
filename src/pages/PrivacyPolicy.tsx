import React from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import { PageRoute } from '../types';
import { ArrowLeft } from 'lucide-react';

interface PrivacyProps {
  onNavigate: (page: PageRoute) => void;
}

export const PrivacyPolicy: React.FC<PrivacyProps> = ({ onNavigate }) => {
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
          Legal &amp; Compliance
        </p>
        <h1 className="text-3xl font-extrabold text-[#0B1324]">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: July 2026 · {COMPANY_INFO.name}</p>
      </div>

      <div className="space-y-6 text-xs sm:text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">1. Information Collection</h2>
          <p>
            At {COMPANY_INFO.name}, we collect personal details provided directly by you when submitting contact forms, requesting quotes, or connecting via WhatsApp. This information includes your name, phone number, email address, company details, and project requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">
            2. Use of Collected Information
          </h2>
          <p>
            The information collected is strictly utilized to provide digital marketing consultation, ad campaign management, custom website development, and direct client communications led by Founder Aftab Hussain. We do NOT sell, lease, or rent your private details to third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">
            3. Third-Party Tracking &amp; Analytics
          </h2>
          <p>
            Our website uses standard privacy-compliant pixel trackers (Google Analytics, Meta Conversions API) to analyze user traffic patterns and optimize ad campaigns. All data gathered is aggregated and anonymous.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-[#0B1324]">4. Contact &amp; Inquiries</h2>
          <p>
            For any questions regarding your data privacy, contact Founder Aftab Hussain directly via email at{' '}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="text-[#0B1324] font-bold underline underline-offset-4"
            >
              {COMPANY_INFO.email}
            </a>{' '}
            or phone/WhatsApp at {COMPANY_INFO.phone}.
          </p>
        </section>
      </div>
    </div>
  );
};
