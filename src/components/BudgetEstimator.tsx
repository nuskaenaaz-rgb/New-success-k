import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import { 
  Calculator, 
  TrendingUp, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Users 
} from 'lucide-react';

interface BudgetEstimatorProps {
  onOpenQuoteModal?: () => void;
}

export const BudgetEstimator: React.FC<BudgetEstimatorProps> = ({ onOpenQuoteModal }) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['Meta Ads', 'Website Design']);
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
        setSelectedServices(selectedServices.filter(s => s !== serviceId));
      }
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  // Projected Lead Estimates Calculation based on average metrics
  const estimatedLeads = Math.round((monthlyBudget / 180) * (selectedServices.length >= 2 ? 1.25 : 1));
  const estimatedVisits = Math.round(monthlyBudget * 1.8);
  const estimatedRoas = selectedServices.includes('Meta Ads') || selectedServices.includes('Google Ads') ? '4.5x - 6.2x' : '3.0x - 4.5x';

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
    <section className="py-20 bg-slate-50 relative overflow-hidden border-y border-slate-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold mb-3">
            <Calculator className="w-3.5 h-3.5 text-violet-600" />
            <span>Interactive ROI & Budget Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Estimate Your <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Digital Growth & ROAS</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm">
            Select your preferred digital growth channels and budget to see estimated monthly leads and campaign returns.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            
            {/* 1. Select Services */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-3 flex items-center justify-between">
                <span>1. Select Required Digital Services</span>
                <span className="text-violet-700 font-bold">({selectedServices.length} Selected)</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availableServices.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`p-3 rounded-2xl text-left border transition-all text-xs flex flex-col justify-between ${
                        isSelected
                          ? 'bg-violet-50 border-violet-400 text-violet-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="font-bold text-xs leading-snug">{service.name}</span>
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-violet-600' : 'opacity-0'}`} />
                      </div>
                      <span className="text-[10px] text-slate-500">Add to strategy</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Industry Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                2. Select Your Business Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-violet-500 focus:bg-white"
              >
                <option value="Local Business / Clinic">Local Service Business / Clinic / Showroom</option>
                <option value="Real Estate">Real Estate & Property Development</option>
                <option value="E-commerce Fashion & Retail">E-commerce Fashion, Beauty & Retail</option>
                <option value="Healthcare & Fitness">Healthcare, Hospital & Fitness Gyms</option>
                <option value="Education & Academy">Schools, Colleges & Online Education</option>
                <option value="B2B & IT Services">B2B Manufacturing & IT Services</option>
              </select>
            </div>

            {/* 3. Budget Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  3. Target Monthly Investment
                </label>
                <span className="text-lg font-black text-violet-700">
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
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
              />

              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-medium">
                <span>₹3,000 (Starter)</span>
                <span>₹15,000 (Pro)</span>
                <span>₹50,000+ (Scale)</span>
              </div>
            </div>

          </div>

          {/* Results Display Column */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-violet-200 shadow-md relative overflow-hidden space-y-6 text-slate-900">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-700">Estimated Impact</span>
                <h3 className="text-xl font-bold text-slate-900">Campaign Forecast</h3>
              </div>
              <div className="p-3 rounded-2xl bg-violet-50 border border-violet-200 text-violet-700">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Stat Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Projected Monthly Leads</p>
                    <p className="text-lg font-black text-slate-900">~{estimatedLeads} Qualified Leads</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                  +High Intent
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-100 text-violet-700">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Estimated Monthly Impressions</p>
                    <p className="text-lg font-black text-slate-900">~{estimatedVisits.toLocaleString('en-IN')} Visitors</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-violet-800 bg-violet-100 px-2.5 py-1 rounded-full border border-violet-200">
                  Targeted
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Average Expected ROAS</p>
                    <p className="text-lg font-black text-amber-700">{estimatedRoas}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
                  Top Tier
                </span>
              </div>
            </div>

            {/* Direct Send Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleSendWhatsAppEstimate}
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 fill-white" />
                <span>Send Estimate to Founder on WhatsApp</span>
              </button>

              <p className="text-[10px] text-center text-slate-500 leading-normal">
                *Note: Final pricing and lead output vary depending on target geographical competition, ad spend allocation, and creative assets.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
