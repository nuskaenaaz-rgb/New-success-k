import React from 'react';
import { PageRoute } from '../types';
import {
  COMPANY_INFO,
  SERVICES,
  MONTHLY_PLANS,
  PORTFOLIO_PROJECTS,
  TESTIMONIALS,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
} from '../data/agencyData';
import { FounderSection } from '../components/FounderSection';
import { BudgetEstimator } from '../components/BudgetEstimator';
import { HeroMarketingVisual } from '../components/HeroMarketingVisual';
import {
  ArrowRight,
  MessageCircle,
  Zap,
  CheckCircle2,
  Star,
  ShieldCheck,
  ChevronRight,
  Code2,
  Megaphone,
  Search,
  Layout,
  Video,
  PenTool,
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenQuoteModal }) => {
  return (
    <div className="space-y-0 bg-white text-[#0B1324]">
      {/* 1. LUXURY WHITE CORPORATE HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 bg-white overflow-hidden">
        {/* Subtle Architectural Silver Grid & Soft Ambient Lighting */}
        <div className="hero-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
        <div className="mesh-bg" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 text-left space-y-6">
              {/* Refined Editorial Kicker */}
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
                <span className="w-6 h-[2px] bg-[#0B1324]" />
                <span>#1 ROAS-Focused Digital Marketing &amp; Web Agency · By Aftab Hussain</span>
              </div>

              {/* Bold Luxury Display Headline */}
              <h1 className="text-[2.45rem] sm:text-5xl xl:text-[3.65rem] font-extrabold text-[#0B1324] tracking-tight leading-[1.08]">
                We Build{' '}
                <span className="text-metallic-accent">High-ROAS Ad Funnels</span> &amp;
                World-Class Websites
              </h1>

              {/* Value Proposition */}
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
                Stop losing potential customers to competitors.{' '}
                <strong className="text-[#0B1324] font-bold">
                  New Success Key Digital Agency
                </strong>{' '}
                delivers complete Meta Ads, Google PPC, High-Speed Web Development, and Local SEO solutions that double your sales revenue.
              </p>

              {/* Refined Service Capability Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="service-tag-artistic">Meta Facebook Ads</span>
                <span className="service-tag-artistic">Google PPC</span>
                <span className="service-tag-artistic">Full-Stack Web Dev</span>
                <span className="service-tag-artistic">Local SEO</span>
                <span className="service-tag-artistic">Ecommerce Funnels</span>
              </div>

              {/* Primary & Secondary Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onOpenQuoteModal}
                  className="cta-button-artistic !py-4 !px-7 !text-xs sm:!text-sm cursor-pointer group"
                >
                  <span>Get Free Growth Strategy Proposal</span>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Founder Aftab Hussain, I would like to inquire about your digital marketing packages.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl bg-emerald-50/90 hover:bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm border border-emerald-200 transition-all flex items-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>

              {/* Executive Trust Signals Strip */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0B1324]" />
                  <span>100% Guaranteed Transparency</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#0B1324] fill-[#0B1324]" />
                  <span>4.9/5 Rated by 85+ Active Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#0B1324]" />
                  <span>Sub-1 Sec Fast Web Speeds</span>
                </div>
              </div>
            </div>

            {/* Right Column: Sophisticated Digital Marketing / AI Advertising Showcase */}
            <div className="lg:col-span-5">
              <HeroMarketingVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY METRICS COUNTERS */}
      <section className="py-12 bg-[#F7F8FA] border-y border-slate-200/80 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] font-mono-num">
                {COMPANY_INFO.projectsCompleted}+
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-500">
                Successful Projects
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] font-mono-num">
                {COMPANY_INFO.avgRoas}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-500">
                Average Ad ROAS
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] font-mono-num">
                {COMPANY_INFO.clientSatisfaction}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-500">
                Client Retention Rate
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] font-mono-num">
                {COMPANY_INFO.experienceYears}+ Yrs
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-500">
                Industry Experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES HIGHLIGHT GRID */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-2.5">
                Full-Service Growth Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
                Our Specialized{' '}
                <span className="text-metallic-accent">Digital Solutions</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="text-xs sm:text-sm font-bold text-[#0B1324] hover:text-slate-600 flex items-center gap-1 group cursor-pointer"
            >
              <span>Explore All 25+ Services</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.slice(0, 6).map((service, index) => (
              <div
                key={service.id}
                className="luxury-card group p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] group-hover:bg-[#0B1324] group-hover:text-white group-hover:border-[#0B1324] transition-colors">
                      {service.iconName === 'Megaphone' && <Megaphone className="w-5 h-5" />}
                      {service.iconName === 'Search' && <Search className="w-5 h-5" />}
                      {service.iconName === 'Code2' && <Code2 className="w-5 h-5" />}
                      {service.iconName === 'Layout' && <Layout className="w-5 h-5" />}
                      {service.iconName === 'Video' && <Video className="w-5 h-5" />}
                      {service.iconName === 'PenTool' && <PenTool className="w-5 h-5" />}
                    </div>

                    <div className="flex items-center gap-2">
                      {service.popular && (
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B1324] bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                          High ROAS
                        </span>
                      )}
                      <span className="text-xs font-bold text-slate-300 font-mono-num">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#0B1324] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1324] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-[0.14em] block font-bold">
                      Starting At
                    </span>
                    <span className="text-sm font-extrabold text-[#0B1324] font-mono-num">
                      {service.startingPrice}
                    </span>
                  </div>

                  <button
                    onClick={onOpenQuoteModal}
                    className="p-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 hover:bg-[#0B1324] hover:border-[#0B1324] hover:text-white text-[#0B1324] transition-all cursor-pointer"
                    title="Inquire Service"
                    aria-label={`Inquire about ${service.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOUNDER SECTION */}
      <FounderSection onOpenQuoteModal={onOpenQuoteModal} />

      {/* 5. INTERACTIVE BUDGET & ROI ESTIMATOR */}
      <BudgetEstimator onOpenQuoteModal={onOpenQuoteModal} />

      {/* 6. PORTFOLIO CASE STUDIES SHOWCASE */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
              Proven Revenue Results
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
              Featured{' '}
              <span className="text-metallic-accent">Client Growth Case Studies</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Real metrics from actual campaigns managed by Founder Aftab Hussain and team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                className="luxury-card group overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#0B1324] border border-slate-200/80 shadow-xs">
                    {proj.categoryLabel}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-extrabold text-[#0B1324] tracking-tight">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">{proj.description}</p>

                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                    {proj.results.map((res, i) => (
                      <div
                        key={i}
                        className="text-center p-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200/80"
                      >
                        <p className="text-xs font-extrabold text-[#0B1324] font-mono-num">
                          {res.value}
                        </p>
                        <p className="text-[9px] text-slate-500 font-semibold mt-0.5">
                          {res.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('portfolio')}
              className="cta-button-artistic !py-3.5 !px-8 !text-xs sm:!text-sm cursor-pointer group"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. PRICING SNAPSHOT (MONTHLY PLANS) */}
      <section className="py-24 bg-[#F7F8FA] relative border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
              Transparent &amp; Affordable
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
              Monthly Growth &amp;{' '}
              <span className="text-metallic-accent">Website Development Packages</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              No hidden fees. Transparent, scalable plans tailored to your exact business size.
            </p>
          </div>

          {/* Monthly Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {MONTHLY_PLANS.slice(0, 4).map((plan) => (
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
                      className={`text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md inline-block mb-3 ${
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
                  onClick={onOpenQuoteModal}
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

          <p className="text-xs text-center text-slate-500 mt-8">
            *Pricing may vary depending on custom project requirements and ad spend volume.
          </p>
        </div>
      </section>

      {/* 8. OUR 5-STEP SUCCESS ROADMAP */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
              Structured Methodology
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
              Our 5-Step <span className="text-metallic-accent">Digital Growth Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 relative group hover:border-[#0B1324] hover:bg-white transition-all"
              >
                <span className="text-3xl font-extrabold text-slate-300 group-hover:text-[#0B1324] transition-colors block mb-3 font-mono-num">
                  {step.step}
                </span>
                <h3 className="text-sm font-extrabold text-[#0B1324] mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE US */}
      <section className="py-24 bg-[#F7F8FA] relative border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
              The NSK Advantage
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
              Why Business Leaders Choose{' '}
              <span className="text-metallic-accent">NSK Digital Agency</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {WHY_CHOOSE_US.map((item, i) => (
              <div
                key={i}
                className="luxury-card p-7 space-y-3.5"
              >
                <div className="p-3 rounded-xl bg-[#F7F8FA] text-[#0B1324] inline-block border border-slate-200">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-[#0B1324]">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CLIENT REVIEWS TESTIMONIALS */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
              Verified Feedback
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1324] tracking-tight">
              What Our <span className="text-metallic-accent">Clients Say About Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.slice(0, 2).map((test) => (
              <div
                key={test.id}
                className="p-8 rounded-3xl bg-[#F7F8FA] border border-slate-200/90 space-y-5 shadow-xs"
              >
                <div className="flex items-center gap-1 text-[#0B1324]">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#0B1324]" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic leading-relaxed">
                  &ldquo;{test.review}&rdquo;
                </p>
                <div className="flex items-center gap-4 pt-5 border-t border-slate-200/90">
                  <img
                    src={test.avatar}
                    alt={test.clientName}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0B1324]">{test.clientName}</h4>
                    <p className="text-xs text-slate-600 font-semibold">
                      {test.clientTitle}, {test.companyName}
                    </p>
                    <p className="text-[11px] text-emerald-700 font-bold mt-0.5">
                      Impact: {test.resultsAchieved}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL LUXURY DARK NAVY CALL TO ACTION BANNER */}
      <section className="py-24 bg-gradient-to-br from-[#0B1324] via-[#131F36] to-[#0B1324] border-t border-slate-800 relative overflow-hidden text-white">
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-400/50 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ready To Double Your Business Revenue with{' '}
            <span className="text-silver-highlight">Proven Digital Funnels</span>?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Book a 1-on-1 growth strategy session directly with Founder{' '}
            <strong className="text-white">Aftab Hussain</strong>. We audit your ad funnels, website, and SEO strategy completely free.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#0B1324] font-extrabold text-sm shadow-xl transition-all cursor-pointer"
            >
              Request Free Proposal Now
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Aftab Hussain, I would like to book my free digital growth strategy call.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>WhatsApp Founder Directly</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
