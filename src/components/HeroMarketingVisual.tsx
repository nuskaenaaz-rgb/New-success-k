import React from 'react';
import { TrendingUp, Target, Globe, ShieldCheck, ArrowUpRight, Layers } from 'lucide-react';
import { NSK_LOGO_SRC } from './NSKLogo';

export const HeroMarketingVisual: React.FC = () => {
  const channelMetrics = [
    { name: 'Meta Ads ROAS', metric: '4.9x', width: '92%', sub: 'AI Audience Scaling' },
    { name: 'Google Search & PPC', metric: '4.4x', width: '84%', sub: 'High-Intent Leads' },
    { name: 'Local SEO & Organic', metric: '+310%', width: '78%', sub: 'Top-3 Map Rankings' },
    { name: 'Web Core Vitals', metric: '98/100', width: '96%', sub: 'Sub-Second Load' },
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:ml-auto select-none">
      {/* Subtle Architectural Concentric Silver Halo Behind Visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 flex items-center justify-center"
      >
        <div className="w-[420px] h-[420px] rounded-full border border-slate-200/70 bg-gradient-to-tr from-slate-100/60 via-white/30 to-slate-200/40 blur-[1px]" />
        <div className="absolute w-[310px] h-[310px] rounded-full border border-slate-300/45" />
      </div>

      {/* Main Executive Performance Showcase Card */}
      <div className="relative rounded-[28px] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_28px_70px_-24px_rgba(11,19,36,0.16),0_2px_6px_rgba(11,19,36,0.04)] overflow-hidden">
        {/* Subtle Top Brushed Silver Trim */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#0B1324] via-slate-400 to-[#0B1324]" />

        {/* Header Row with NSK Circular Emblem */}
        <div className="px-6 pt-6 pb-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={NSK_LOGO_SRC}
              alt="NSK Digital Agency Emblem"
              className="w-12 h-12 rounded-full object-contain ring-1 ring-slate-200 shadow-sm bg-white shrink-0"
            />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Growth Intelligence
              </p>
              <h3 className="text-base font-extrabold text-[#0B1324] tracking-tight">
                AI-Driven Campaign Architecture
              </h3>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1324] text-white text-xs font-bold font-mono-num">
              <TrendingUp className="w-3.5 h-3.5 text-slate-300" />
              4.8x ROAS
            </span>
          </div>
        </div>

        {/* Attribution & Revenue Curve Graph */}
        <div className="px-6 pt-5 pb-4 bg-gradient-to-b from-slate-50/70 to-white">
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Client Revenue Trajectory
              </p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-extrabold text-[#0B1324] font-mono-num">
                  +284%
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Qualified Lead Velocity
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span className="text-[#0B1324] font-bold">Q4</span>
            </div>
          </div>

          {/* Precision Vector Performance Curve */}
          <div className="relative h-32 w-full">
            <svg
              viewBox="0 0 420 128"
              className="w-full h-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Campaign ROAS growth trajectory chart"
            >
              <defs>
                <linearGradient id="nskCurveFill" x1="0" y1="0" x2="0" y2="128" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0B1324" stopOpacity="0.16" />
                  <stop offset="65%" stopColor="#64748B" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="nskCurveStroke" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="45%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0B1324" />
                </linearGradient>
              </defs>

              {/* Subtle Architectural Grid Lines */}
              <line x1="0" y1="26" x2="420" y2="26" stroke="#E2E8F0" strokeDasharray="3 4" strokeWidth="1" />
              <line x1="0" y1="64" x2="420" y2="64" stroke="#E2E8F0" strokeDasharray="3 4" strokeWidth="1" />
              <line x1="0" y1="102" x2="420" y2="102" stroke="#E2E8F0" strokeDasharray="3 4" strokeWidth="1" />

              {/* Soft Fill Area */}
              <path
                d="M 4 106 C 68 98, 102 88, 148 72 C 194 56, 232 62, 282 40 C 330 19, 368 18, 412 10 L 412 122 L 4 122 Z"
                fill="url(#nskCurveFill)"
              />

              {/* Crisp Metallic-Navy Line */}
              <path
                d="M 4 106 C 68 98, 102 88, 148 72 C 194 56, 232 62, 282 40 C 330 19, 368 18, 412 10"
                stroke="url(#nskCurveStroke)"
                strokeWidth="2.75"
                strokeLinecap="round"
              />

              {/* Milestone Data Nodes */}
              <circle cx="148" cy="72" r="4" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <circle cx="282" cy="40" r="4.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
              <circle cx="412" cy="10" r="5.5" fill="#0B1324" stroke="#CBD5E1" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        {/* Channel Execution Breakdown */}
        <div className="px-6 py-5 space-y-3.5 border-t border-slate-100">
          {channelMetrics.map((ch) => (
            <div key={ch.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0B1324]">{ch.name}</span>
                  <span className="hidden sm:inline text-[11px] text-slate-400">· {ch.sub}</span>
                </div>
                <span className="font-bold text-[#0B1324] font-mono-num">{ch.metric}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-slate-400 via-[#334155] to-[#0B1324]"
                  style={{ width: ch.width }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Executive Proof Strip (Dark Navy Luxury Footer Band inside Card) */}
        <div className="px-6 py-4 bg-[#0B1324] text-white grid grid-cols-3 divide-x divide-white/10">
          <div className="pr-3">
            <p className="text-lg font-extrabold font-mono-num tracking-tight">450+</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-slate-300 mt-0.5">
              Projects Delivered
            </p>
          </div>
          <div className="px-4">
            <p className="text-lg font-extrabold font-mono-num tracking-tight">99.2%</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-slate-300 mt-0.5">
              Client Retention
            </p>
          </div>
          <div className="pl-4">
            <p className="text-lg font-extrabold font-mono-num tracking-tight">₹42Cr+</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-slate-300 mt-0.5">
              Ad Spend Managed
            </p>
          </div>
        </div>
      </div>

      {/* Tasteful Floating Corner Capability Accents (Desktop) */}
      <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_30px_-10px_rgba(11,19,36,0.14)] absolute -left-5 top-28">
        <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0B1324]">
          <Target className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-[#0B1324] leading-tight">Precision Targeting</p>
          <p className="text-[10px] text-slate-500">Meta · Google · AI Funnels</p>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_30px_-10px_rgba(11,19,36,0.14)] absolute -right-4 -bottom-4">
        <div className="w-8 h-8 rounded-xl bg-[#0B1324] text-white flex items-center justify-center">
          <ShieldCheck className="w-4 h-4 text-slate-200" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-[#0B1324] leading-tight flex items-center gap-1">
            Verified Agency Partner
            <ArrowUpRight className="w-3 h-3 text-slate-400" />
          </p>
          <p className="text-[10px] text-slate-500 flex items-center gap-1">
            <Globe className="w-3 h-3" /> India &amp; International Clients
          </p>
        </div>
      </div>

      {/* Minimal Floating Geometric Accent Icon */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-center w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-500 shadow-sm absolute -top-4 -right-3"
      >
        <Layers className="w-4 h-4" />
      </div>
    </div>
  );
};
