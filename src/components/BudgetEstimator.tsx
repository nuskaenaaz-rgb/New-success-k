import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import {
  TrendingUp,
  Send,
  CheckCircle2,
  Layers,
  Users,
  BarChart3,
} from 'lucide-react';

interface BudgetEstimatorProps {
  onOpenQuoteModal?: () => void;
}

export const BudgetEstimator: React.FC<BudgetEstimatorProps> = ({ onOpenQuoteModal }) => {
  void onOpenQuoteModal;
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Meta Ads',
    'Website Design',
  ]);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(10000);
  const [industry, setIndustry] = useState<string>('Local Business / Clinic');

  const availableServices = [
    { id: 'Meta Ads', name: 'Meta Facebook/Insta Ads', baseVal: 4000 },
    { id: 'Google Ads', name: 'Google Ads & PPC', baseVal: 5000 },
    { id: 'Website Design', name: 'High-Speed Web Dev', baseVal: 8000 },
    { id: 'SEO', name: 'SEO & Google Maps Rank', baseVal: 6000 },
    { id: 'Social Media', name: 'Reels & SMM Content', baseVal: 4000 },
    { id: 'Branding', name: 'Logo & Brand Identity', baseVal: 3000 },
  ];

  const toggleService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== serviceId));
      }
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const estimatedLeads = Math.round(
    (monthlyBudget / 180) * (selectedServices.length >= 2 ? 1.25 : 1)
  );
  const estimatedVisits = Math.round(monthlyBudget * 1.8);
  const estimatedRoas =
    selectedServices.includes('Meta Ads') || selectedServices.includes('Google Ads')
      ? '4.5x - 6.2x'
      : '3.0x - 4.5x';

  const handleSendWhatsAppEstimate = () => {
    const msg = `Hello *New Success Key Digital Agency*,

I used your website's ROI Calculator to build my digital growth strategy:

🎯 *Selected Services:* ${selectedServices.join(', ')}
🏢 *Industry:* ${industry}
💰 *Target Monthly Spend:* ₹${monthlyBudget.toLocaleString('en-IN')}
📈 *Projected Monthly Leads:* ~${estimatedLeads} Qualified Leads
📊 *Estimated ROAS:* ${estimatedRoas}

Please provide a detailed proposal and kickstart our project!`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section className="py-24 bg-[#F7F8FA] relative overflow-hidden border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
            Interactive ROI &amp; Budget Tool
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
            Estimate Your{' '}
            <span className="text-metallic-accent">Digital Growth &amp; ROAS</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Select your preferred digital growth channels and budget to see estimated monthly leads and campaign returns.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-[0_12px_36px_-18px_rgba(11,19,36,0.08)]">
            {/* 1. Select Services */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#0B1324] mb-3 flex items-center justify-between">
                <span>1. Select Required Digital Services</span>
                <span className="text-slate-500 font-semibold font-mono-num">
                  ({selectedServices.length} Selected)
                </span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availableServices.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`p-3.5 rounded-2xl text-left border transition-all text-xs flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B1324] border-[#0B1324] text-white shadow-sm'
                          : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:text-[#0B1324] hover:bg-white hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 w-full mb-2">
                        <span className="font-bold text-xs leading-snug">{service.name}</span>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-slate-300' : 'opacity-0'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[10px] ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {isSelected ? 'Included in plan' : 'Add to strategy'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Industry Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1324] mb-2">
                2. Select Your Business Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] text-xs font-medium focus:outline-none focus:border-[#0B1324] focus:bg-white transition-colors"
              >
                <option value="Local Business / Clinic">
                  Local Service Business / Clinic / Showroom
                </option>
                <option value="Real Estate">Real Estate &amp; Property Development</option>
                <option value="E-commerce Fashion & Retail">
                  E-commerce Fashion, Beauty &amp; Retail
                </option>
                <option value="Healthcare & Fitness">
                  Healthcare, Hospital &amp; Fitness Gyms
                </option>
                <option value="Education & Academy">
                  Schools, Colleges &amp; Online Education
                </option>
                <option value="B2B & IT Services">B2B Manufacturing &amp; IT Services</option>
              </select>
            </div>

            {/* 3. Budget Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#0B1324]">
                  3. Target Monthly Investment
                </label>
                <span className="text-lg font-extrabold text-[#0B1324] font-mono-num">
                  ₹{monthlyBudget.toLocaleString('en-IN')} / mo
                </span>
              </div>

              <input
                type="range"
                min="3000"
                max="50000"
                step="1000"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B1324]"
              />

              <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-medium font-mono-num">
                <span>₹3,000 (Starter)</span>
                <span>₹15,000 (Pro)</span>
                <span>₹50,000+ (Scale)</span>
              </div>
            </div>
          </div>

          {/* Results Display Column */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-[0_18px_45px_-20px_rgba(11,19,36,0.12)] relative overflow-hidden space-y-6 text-[#0B1324]">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0B1324] via-slate-400 to-[#0B1324]" />

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Estimated Impact
                </span>
                <h3 className="text-xl font-extrabold text-[#0B1324] mt-0.5">Campaign Forecast</h3>
              </div>
              <div className="p-3 rounded-2xl bg-[#0B1324] text-white">
                <TrendingUp className="w-5 h-5 text-slate-200" />
              </div>
            </div>

            {/* Stat Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-slate-200/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324]">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Projected Monthly Leads</p>
                    <p className="text-lg font-extrabold text-[#0B1324] font-mono-num">
                      ~{estimatedLeads} Qualified Leads
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider shrink-0">
                  High Intent
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-slate-200/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#0B1324]">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Estimated Monthly Impressions
                    </p>
                    <p className="text-lg font-extrabold text-[#0B1324] font-mono-num">
                      ~{estimatedVisits.toLocaleString('en-IN')} Visitors
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider shrink-0">
                  Targeted
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0B1324] text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-slate-200">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 font-medium">Average Expected ROAS</p>
                    <p className="text-lg font-extrabold text-white font-mono-num">
                      {estimatedRoas}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider shrink-0">
                  Top Tier
                </span>
              </div>
            </div>

            {/* Direct Send Button */}
            <div className="space-y-3 pt-1">
              <button
                onClick={handleSendWhatsAppEstimate}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Send Estimate to Founder on WhatsApp</span>
              </button>

              <p className="text-[11px] text-center text-slate-500 leading-normal">
                *Note: Final pricing and lead output vary depending on target geographical competition, ad spend allocation, and creative assets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
