import React, { useState } from 'react';
import { MONTHLY_PLANS, WEBSITE_PACKAGES, ADDON_PACKAGES } from '../data/agencyData';
import { PageRoute } from '../types';
import { CheckCircle2, HelpCircle } from 'lucide-react';

interface PricingProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: (planName?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  const [activeTab, setActiveTab] = useState<'monthly' | 'websites' | 'addons'>('monthly');

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Transparent Pricing Structure
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            Flexible Growth Plans &amp;{' '}
            <span className="text-metallic-accent">Website Development Packages</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Choose from monthly retainer strategies or one-time website &amp; design packages. Zero hidden costs.
          </p>
        </div>
      </section>

      {/* Pricing Mode Toggle */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center p-1.5 rounded-2xl bg-[#F7F8FA] border border-slate-200 max-w-lg mx-auto gap-1">
          <button
            onClick={() => setActiveTab('monthly')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'monthly'
                ? 'bg-[#0B1324] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0B1324] hover:bg-white'
            }`}
          >
            Monthly Growth Plans
          </button>

          <button
            onClick={() => setActiveTab('websites')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'websites'
                ? 'bg-[#0B1324] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0B1324] hover:bg-white'
            }`}
          >
            Website Packages
          </button>

          <button
            onClick={() => setActiveTab('addons')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'addons'
                ? 'bg-[#0B1324] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0B1324] hover:bg-white'
            }`}
          >
            Standalone Addons
          </button>
        </div>
      </section>

      {/* Pricing Cards Render */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Monthly Retainer Plans */}
        {activeTab === 'monthly' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {MONTHLY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-7 rounded-3xl border transition-all relative flex flex-col justify-between ${
                  plan.isPopular
                    ? 'bg-[#0B1324] text-white border-[#0B1324] shadow-[0_24px_55px_-18px_rgba(11,19,36,0.38)]'
                    : 'bg-white text-[#0B1324] border-slate-200/90 hover:border-slate-400 shadow-xs'
                }`}
              >
                <div>
                  {plan.badge && (
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-[0.14em] inline-block mb-3 ${
                        plan.isPopular
                          ? 'bg-white/10 text-slate-200 border border-white/20'
                          : 'bg-[#F7F8FA] text-slate-600 border border-slate-200'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}

                  <h3
                    className={`text-xl font-extrabold ${
                      plan.isPopular ? 'text-white' : 'text-[#0B1324]'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <div className="my-4">
                    <span
                      className={`text-3xl font-extrabold font-mono-num ${
                        plan.isPopular ? 'text-white' : 'text-[#0B1324]'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-xs ml-1 ${
                        plan.isPopular ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <p
                    className={`text-xs mb-6 leading-relaxed ${
                      plan.isPopular ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul
                    className={`space-y-2.5 border-t pt-4 text-xs ${
                      plan.isPopular
                        ? 'border-white/10 text-slate-200'
                        : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            plan.isPopular ? 'text-slate-300' : 'text-[#0B1324]'
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(plan.name)}
                  className={`w-full mt-8 py-3.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    plan.isPopular
                      ? 'bg-white hover:bg-slate-100 text-[#0B1324] shadow-md'
                      : 'bg-[#0B1324] hover:bg-[#162238] text-white'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* 2. Website Packages */}
        {activeTab === 'websites' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {WEBSITE_PACKAGES.map((web) => (
              <div
                key={web.id}
                className={`p-7 rounded-3xl border transition-all relative flex flex-col justify-between ${
                  web.isPopular
                    ? 'bg-[#0B1324] text-white border-[#0B1324] shadow-[0_24px_55px_-18px_rgba(11,19,36,0.38)]'
                    : 'bg-white text-[#0B1324] border-slate-200/90 hover:border-slate-400 shadow-xs'
                }`}
              >
                <div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider inline-block mb-3 ${
                      web.isPopular
                        ? 'bg-white/10 text-slate-200 border border-white/20'
                        : 'bg-[#F7F8FA] text-slate-600 border border-slate-200'
                    }`}
                  >
                    Delivery: {web.deliveryTime}
                  </span>

                  <h3
                    className={`text-xl font-extrabold ${
                      web.isPopular ? 'text-white' : 'text-[#0B1324]'
                    }`}
                  >
                    {web.name}
                  </h3>

                  <div className="my-4">
                    <span
                      className={`text-3xl font-extrabold font-mono-num ${
                        web.isPopular ? 'text-white' : 'text-[#0B1324]'
                      }`}
                    >
                      {web.price}
                    </span>
                  </div>

                  <p
                    className={`text-xs mb-6 leading-relaxed ${
                      web.isPopular ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {web.description}
                  </p>

                  <ul
                    className={`space-y-2.5 border-t pt-4 text-xs ${
                      web.isPopular
                        ? 'border-white/10 text-slate-200'
                        : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    {web.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            web.isPopular ? 'text-slate-300' : 'text-[#0B1324]'
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(web.name)}
                  className={`w-full mt-8 py-3.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    web.isPopular
                      ? 'bg-white hover:bg-slate-100 text-[#0B1324] shadow-md'
                      : 'bg-[#0B1324] hover:bg-[#162238] text-white'
                  }`}
                >
                  Select Package
                </button>
              </div>
            ))}
          </div>
        )}

        {/* 3. Standalone Addons */}
        {activeTab === 'addons' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADDON_PACKAGES.map((addon, i) => (
              <div
                key={i}
                className="luxury-card p-7 space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#0B1324]">{addon.title}</h3>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#F7F8FA] text-slate-600 border border-slate-200 shrink-0">
                      {addon.type}
                    </span>
                  </div>

                  <p className="text-2xl font-extrabold text-[#0B1324] font-mono-num my-2.5">
                    {addon.price}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{addon.description}</p>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(addon.title)}
                  className="w-full py-3 rounded-xl bg-[#0B1324] hover:bg-[#162238] text-white text-xs font-bold transition-all mt-4 cursor-pointer"
                >
                  Order Service
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Pricing Disclaimer Note */}
        <div className="mt-12 p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 text-center max-w-3xl mx-auto">
          <p className="text-xs text-slate-600 flex items-center justify-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#0B1324] shrink-0" />
            <span>
              Pricing may vary depending on project requirements, custom integrations, and target geographical ad spend.
            </span>
          </p>
        </div>
      </section>
    </div>
  );
};
