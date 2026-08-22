import React from 'react';
import { COMPANY_INFO, WHY_CHOOSE_US } from '../data/agencyData';
import { FounderSection } from '../components/FounderSection';
import { PageRoute } from '../types';
import { 
  Target, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

interface AboutProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate, onOpenQuoteModal }) => {
  return (
    <div className="pt-28 pb-20 space-y-20 bg-white text-slate-900">
      
      {/* Page Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold inline-block">
            Who We Are
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            About <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">New Success Key Digital Agency</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Founded by <strong className="text-slate-900 font-bold">Aftab Hussain (Mohammed Kasim)</strong>, we are a premier digital marketing & business growth agency driven by measurable ROAS, fast web technology, and creative excellence.
          </p>
        </div>
      </section>

      {/* Founder Section Feature */}
      <FounderSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* Agency Mission & Story */}
      <section className="py-12 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold">
                Our Journey & Purpose
              </span>

              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Empowering Businesses to Dominate Their Market Online
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                {COMPANY_INFO.name} was established with a singular focus: to bridge the gap between technical digital capabilities and real profit metrics. Too many agency options deliver vanity social likes while businesses struggle with high ad costs and low conversion rates.
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                Under the strategic direction of Founder Aftab Hussain, we built a full-suite digital growth agency combining Meta Facebook/Instagram Ads, Google PPC Search, Search Engine Optimization (SEO), high-speed custom web design, and video reels editing under one unified roof.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-2xl font-black text-violet-700">450+</p>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5">Projects Delivered</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-2xl font-black text-amber-600">99.2%</p>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5">Client Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Vision & Mission Cards */}
            <div className="space-y-6">
              
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 relative space-y-3 shadow-sm">
                <div className="p-3 rounded-xl bg-violet-100 text-violet-700 inline-block border border-violet-200">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To provide transparent, high-performing digital marketing and web solutions that turn ad spend into scalable revenue for local businesses, startups, and established brands across India and globally.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 relative space-y-3 shadow-sm">
                <div className="p-3 rounded-xl bg-amber-100 text-amber-800 inline-block border border-amber-200">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  To become the most trusted digital growth partner for businesses seeking sustainable market dominance through innovation, clean technology, and founder-led personal care.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 bg-slate-50 relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Partner With <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">New Success Key Digital Agency</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
                <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 inline-block">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Work With Us Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
