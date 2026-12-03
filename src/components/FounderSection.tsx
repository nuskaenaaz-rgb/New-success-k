import React from 'react';
import { COMPANY_INFO } from '../data/agencyData';
import {
  Award,
  MessageCircle,
  Phone,
  CheckCircle2,
  TrendingUp,
  Target,
  Quote,
} from 'lucide-react';

interface FounderSectionProps {
  onOpenQuoteModal?: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenQuoteModal }) => {
  void onOpenQuoteModal;
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Soft Diffused Platinum Ambient Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-slate-200/40 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-100/70 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Founder Photo Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-md w-full">
              {/* Subtle Brushed Silver Outer Frame Glow */}
              <div className="absolute -inset-2 bg-gradient-to-br from-slate-200/70 via-white to-slate-300/60 rounded-[32px] blur-lg opacity-70 pointer-events-none" />

              {/* Crisp White Architectural Frame Container */}
              <div className="relative rounded-3xl bg-white border border-slate-200/90 p-3 shadow-[0_24px_55px_-20px_rgba(11,19,36,0.14)] overflow-hidden">
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={COMPANY_INFO.founderImage}
                    alt={`${COMPANY_INFO.founder} - Founder of New Success Key Digital Agency`}
                    className="w-full h-[450px] object-cover object-top rounded-2xl transform group-hover:scale-[1.03] transition duration-700 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== COMPANY_INFO.founderImageFallback) {
                        target.src = COMPANY_INFO.founderImageFallback;
                      }
                    }}
                  />

                  {/* Subtle Dark Navy Scrim for Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324]/80 via-transparent to-transparent" />

                  {/* Executive Glass Identity Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-[#0B1324] font-extrabold text-lg leading-tight">
                          {COMPANY_INFO.founder}
                        </h4>
                        <p className="text-xs text-slate-600 font-semibold mt-0.5">
                          {COMPANY_INFO.founderTitle}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#0B1324] text-slate-100">
                        <Award className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Founder Key Metrics */}
                <div className="grid grid-cols-2 gap-2.5 mt-3 pt-1">
                  <div className="p-3 rounded-xl bg-[#F7F8FA] border border-slate-200/80 text-center">
                    <p className="text-[11px] text-slate-500 font-medium">Direct Experience</p>
                    <p className="text-sm font-extrabold text-[#0B1324] font-mono-num mt-0.5">
                      {COMPANY_INFO.experienceYears}+ Years
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F7F8FA] border border-slate-200/80 text-center">
                    <p className="text-[11px] text-slate-500 font-medium">Projects Managed</p>
                    <p className="text-sm font-extrabold text-[#0B1324] font-mono-num mt-0.5">
                      {COMPANY_INFO.projectsCompleted}+ Brands
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Bio & Leadership Message */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Leadership &amp; Vision
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight leading-tight">
              Meet Founder{' '}
              <span className="text-metallic-accent">Aftab Hussain</span>
            </h2>

            <div className="relative p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 italic text-slate-700 text-sm leading-relaxed">
              <Quote className="w-7 h-7 text-slate-300 absolute top-4 left-4" />
              <p className="relative z-10 pl-6">
                &ldquo;Our core philosophy at New Success Key Digital Agency is simple: We don&apos;t just sell services, we build predictable growth engines. In today&apos;s hyper-competitive market, your business deserves measurable ROAS, fast-loading web technology, and direct personal accountability.&rdquo;
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              Aftab Hussain (Mohammed Kasim) is an experienced digital strategist and entrepreneur with a proven track record of scaling local Indian businesses, healthcare clinics, e-commerce stores, and real estate agencies into multi-million revenue leaders.
            </p>

            {/* Core Leadership Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                <CheckCircle2 className="w-5 h-5 text-[#0B1324] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B1324]">Direct Growth Consulting</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Personal 1-on-1 strategy sessions with Aftab Hussain.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                <Target className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B1324]">Strict ROAS Guarantee</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Data-driven ad funnels built for maximum ROI.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                <TrendingUp className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B1324]">Full Transparency</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Live access to ad accounts and conversion metrics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                <Phone className="w-5 h-5 text-[#0B1324] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0B1324]">Direct Line Access</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    WhatsApp and call support straight to leadership.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-wrap gap-3.5 items-center">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Aftab Hussain, I would like a 1-on-1 digital growth consultation for my business.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Connect with Founder on WhatsApp</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="cta-button-secondary !py-3.5 !px-6 text-xs sm:text-sm"
              >
                <Phone className="w-4 h-4 text-slate-600" />
                <span>Direct Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
