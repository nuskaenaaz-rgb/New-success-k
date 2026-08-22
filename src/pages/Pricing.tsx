import React, { useState } from 'react';
import { MONTHLY_PLANS, WEBSITE_PACKAGES, ADDON_PACKAGES } from '../data/agencyData';
import { PageRoute } from '../types';
import { 
  CheckCircle2, 
  HelpCircle
} from 'lucide-react';

interface PricingProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: (planName?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<'monthly' | 'websites' | 'addons'>('monthly');

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold inline-block">
            Transparent Pricing Structure
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Flexible Growth Plans & <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Website Development Packages</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Choose from monthly retainer strategies or one-time website & design packages. Zero hidden costs.
          </p>
        </div>
      </section>

      {/* Pricing Mode Toggle */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('monthly')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'monthly'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            Monthly Growth Plans
          </button>

          <button
            onClick={() => setActiveTab('websites')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'websites'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            Website Packages
          </button>

          <button
            onClick={() => setActiveTab('addons')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'addons'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MONTHLY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-3xl border transition-all relative flex flex-col justify-between ${
                  plan.isPopular
                    ? 'bg-white border-violet-600 shadow-xl scale-105 ring-2 ring-violet-500/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  {plan.badge && (
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block mb-3 ${
                      plan.isPopular ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {plan.badge}
                    </span>
                  )}

                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>

                  <div className="my-4">
                    <span className="text-3xl font-black text-slate-900">{plan.price}</span>
                    <span className="text-xs text-slate-500">{plan.period}</span>
                  </div>

                  <p className="text-xs text-slate-600 mb-6">{plan.description}</p>

                  <ul className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(plan.name)}
                  className={`w-full mt-8 py-3 rounded-xl font-bold text-xs transition-all ${
                    plan.isPopular
                      ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-600/20'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEBSITE_PACKAGES.map((web) => (
              <div
                key={web.id}
                className={`p-6 rounded-3xl bg-white border transition-all relative flex flex-col justify-between ${
                  web.isPopular ? 'border-violet-600 shadow-xl ring-2 ring-violet-500/20' : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-violet-100 text-violet-800 border border-violet-200 inline-block mb-3">
                    Delivery: {web.deliveryTime}
                  </span>

                  <h3 className="text-xl font-bold text-slate-900">{web.name}</h3>

                  <div className="my-4">
                    <span className="text-3xl font-black text-amber-600">{web.price}</span>
                  </div>

                  <p className="text-xs text-slate-600 mb-6">{web.description}</p>

                  <ul className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {web.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(web.name)}
                  className="w-full mt-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-md transition-all"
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
              <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900">{addon.title}</h3>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">{addon.type}</span>
                  </div>

                  <p className="text-2xl font-black text-amber-600 my-2">{addon.price}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{addon.description}</p>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(addon.title)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-800 text-xs font-bold transition-all mt-4"
                >
                  Order Service
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Pricing Disclaimer Note */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-3xl mx-auto">
          <p className="text-xs text-slate-600 flex items-center justify-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Pricing may vary depending on project requirements, custom integrations, and target geographical ad spend.</span>
          </p>
        </div>

      </section>

    </div>
  );
};
