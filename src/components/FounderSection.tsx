import React from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import { 
  Award, 
  MessageCircle, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Target, 
  Quote 
} from 'lucide-react';

interface FounderSectionProps {
  onOpenQuoteModal?: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Ambient Subtle Radial Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Founder Photo Column with Glass Frame & Glow */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-md w-full">
              
              {/* Outer Violet Soft Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500 rounded-3xl blur-xl opacity-25 group-hover:opacity-45 transition duration-700"></div>

              {/* White Frame Container */}
              <div className="relative rounded-3xl bg-white border border-slate-200 p-3 shadow-xl backdrop-blur-2xl overflow-hidden">
                
                {/* Photo aspect with preserved face - no awkward cropping */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img 
                    src={COMPANY_INFO.founderImage} 
                    alt={`${COMPANY_INFO.founder} - Founder of New Success Key Digital Agency`} 
                    className="w-full h-[450px] object-cover object-top rounded-2xl transform group-hover:scale-105 transition duration-700 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== COMPANY_INFO.founderImageFallback) {
                        target.src = COMPANY_INFO.founderImageFallback;
                      }
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>

                  {/* Glass Card Badge Overlay on Photo */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-slate-900 font-bold text-lg leading-tight">{COMPANY_INFO.founder}</h4>
                        <p className="text-xs text-violet-700 font-bold">{COMPANY_INFO.founderTitle}</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-violet-50 border border-violet-200 text-violet-700">
                        <Award className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Founder Stat Pills */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-1">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <p className="text-xs text-slate-500 font-medium">Direct Experience</p>
                    <p className="text-sm font-extrabold text-violet-700">{COMPANY_INFO.experienceYears}+ Years</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <p className="text-xs text-slate-500 font-medium">Projects Managed</p>
                    <p className="text-sm font-extrabold text-emerald-700">{COMPANY_INFO.projectsCompleted}+ Brands</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Founder Bio & Leadership Message */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-violet-600" />
              <span>Leadership & Vision</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Meet Founder <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Aftab Hussain</span>
            </h2>

            <div className="relative p-6 rounded-2xl bg-slate-50 border border-slate-200/80 italic text-slate-700 text-sm leading-relaxed shadow-sm">
              <Quote className="w-8 h-8 text-violet-300 absolute top-3 left-3" />
              <p className="relative z-10 pl-4">
                "Our core philosophy at New Success Key Digital Agency is simple: We don't just sell services, we build predictable growth engines. In today's hyper-competitive market, your business deserves measurable ROAS, fast-loading web technology, and direct personal accountability."
              </p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              Aftab Hussain (Mohammed Kasim) is an experienced digital strategist and entrepreneur with a proven track record of scaling local Indian businesses, healthcare clinics, e-commerce stores, and real estate agencies into multi-million revenue leaders.
            </p>

            {/* Core Leadership Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Direct Growth Consulting</h4>
                  <p className="text-[11px] text-slate-600">Personal 1-on-1 strategy sessions with Aftab Hussain.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <Target className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Strict ROAS Guarantee</h4>
                  <p className="text-[11px] text-slate-600">Data-driven ad funnels built for maximum ROI.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Full Transparency</h4>
                  <p className="text-[11px] text-slate-600">Live access to ad accounts and conversion metrics.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <Phone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Direct Line Access</h4>
                  <p className="text-[11px] text-slate-600">WhatsApp and call support straight to leadership.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Aftab Hussain, I would like a 1-on-1 digital growth consultation for my business.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Connect with Founder on WhatsApp</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-200 transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-violet-600" />
                <span>Direct Call</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
