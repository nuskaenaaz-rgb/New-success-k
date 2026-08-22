import React from 'react';
import { PageRoute } from '../types';
import { COMPANY_INFO, SERVICES, MONTHLY_PLANS, PORTFOLIO_PROJECTS, TESTIMONIALS, PROCESS_STEPS, WHY_CHOOSE_US } from '../data/agencyData';
import { FounderSection } from '../components/FounderSection';
import { BudgetEstimator } from '../components/BudgetEstimator';
import { 
  Sparkles, 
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
  PenTool
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenQuoteModal }) => {
  return (
    <div className="space-y-0 bg-white text-slate-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] pt-32 pb-20 flex items-center justify-center bg-gradient-to-b from-violet-50/40 via-white to-slate-50 overflow-hidden">
        
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-violet-400/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Top Artistic Badge */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="pricing-badge-artistic">
              #1 ROAS-Focused Digital Marketing & Web Agency • By Aftab Hussain
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-5xl mx-auto">
            We Build <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">High-ROAS Ad Funnels</span> & World-Class Websites
          </h1>

          <p className="mt-6 text-slate-600 text-base sm:text-xl max-w-3xl mx-auto font-normal leading-relaxed">
            Stop losing potential customers to competitors. <strong className="text-slate-900 font-bold">New Success Key Digital Agency</strong> delivers complete Meta Ads, Google PPC, High-Speed Web Development, and Local SEO solutions that double your sales revenue.
          </p>

          {/* Service Pill Tags Teaser */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            <span className="service-tag-artistic">Meta Facebook Ads</span>
            <span className="service-tag-artistic">Google PPC</span>
            <span className="service-tag-artistic">Full-Stack Web Dev</span>
            <span className="service-tag-artistic">Local SEO</span>
            <span className="service-tag-artistic">Ecommerce Funnels</span>
          </div>

          {/* Hero Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            
            <button
              onClick={onOpenQuoteModal}
              className="cta-button-artistic group"
            >
              <Sparkles className="w-5 h-5 fill-white animate-pulse" />
              <span>Get Free Growth Strategy Proposal</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Founder Aftab Hussain, I would like to inquire about your digital marketing packages.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider border border-emerald-300 shadow-sm transition-all flex items-center gap-3 group"
            >
              <MessageCircle className="w-5 h-5 fill-emerald-600/20 text-emerald-600" />
              <span>Instant WhatsApp Chat</span>
            </a>

          </div>

          {/* Hero Trust Micro Signals */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-bold text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Guaranteed Transparency</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>4.9/5 Rated by 85+ Active Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-violet-600" />
              <span>Sub-1 Sec Fast Web Speeds</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. KEY METRICS COUNTERS */}
      <section className="py-12 bg-slate-50 border-y border-slate-200 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-violet-700 to-indigo-700 bg-clip-text text-transparent">
                {COMPANY_INFO.projectsCompleted}+
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Successful Projects</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-amber-600">
                {COMPANY_INFO.avgRoas}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Average Ad ROAS</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-emerald-600">
                {COMPANY_INFO.clientSatisfaction}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Client Retention Rate</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600">
                {COMPANY_INFO.experienceYears}+ Yrs
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Industry Experience</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES HIGHLIGHT GRID */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold inline-block mb-3">
                Full-Service Growth Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Our Specialized <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Digital Solutions</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="mt-4 md:mt-0 text-xs sm:text-sm font-bold text-violet-700 hover:text-violet-800 flex items-center gap-1 group"
            >
              <span>Explore All 25+ Services</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <div 
                key={service.id}
                className="group p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 hover:border-violet-400 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-violet-50 border border-violet-200 text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      {service.iconName === 'Megaphone' && <Megaphone className="w-6 h-6" />}
                      {service.iconName === 'Search' && <Search className="w-6 h-6" />}
                      {service.iconName === 'Code2' && <Code2 className="w-6 h-6" />}
                      {service.iconName === 'Layout' && <Layout className="w-6 h-6" />}
                      {service.iconName === 'Video' && <Video className="w-6 h-6" />}
                      {service.iconName === 'PenTool' && <PenTool className="w-6 h-6" />}
                    </div>
                    {service.popular && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                        High ROAS
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-slate-600 text-xs leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-[11px] text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Starting At</span>
                    <span className="text-sm font-black text-amber-600">{service.startingPrice}</span>
                  </div>

                  <button
                    onClick={onOpenQuoteModal}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-700 transition-all shadow-sm"
                    title="Inquire Service"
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
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold mb-3 inline-block">
              Proven Revenue Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Client Growth Case Studies</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm">
              Real metrics from actual campaigns managed by Founder Aftab Hussain and team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((proj) => (
              <div 
                key={proj.id}
                className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-violet-700 border border-slate-200 shadow-sm">
                    {proj.categoryLabel}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                    {proj.results.map((res, i) => (
                      <div key={i} className="text-center p-2 rounded-xl bg-slate-50 border border-slate-200">
                        <p className="text-xs font-black text-violet-700">{res.value}</p>
                        <p className="text-[9px] text-slate-500 font-medium">{res.label}</p>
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
              className="px-8 py-3.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </button>
          </div>

        </div>
      </section>

      {/* 7. PRICING SNAPSHOT (MONTHLY PLANS) */}
      <section className="py-20 bg-slate-50 relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3 inline-block">
              Transparent & Affordable
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Monthly Growth & <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Website Development Packages</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm">
              No hidden fees. Transparent, scalable plans tailored to your exact business size.
            </p>
          </div>

          {/* Monthly Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MONTHLY_PLANS.slice(0, 4).map((plan) => (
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
                  onClick={onOpenQuoteModal}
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

          <p className="text-[11px] text-center text-slate-500 mt-8">
            *Pricing may vary depending on custom project requirements and ad spend volume.
          </p>

        </div>
      </section>

      {/* 8. OUR 5-STEP SUCCESS ROADMAP */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold mb-3 inline-block">
              Structured Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our 5-Step <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Digital Growth Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group hover:border-violet-400 hover:bg-white transition-all shadow-sm"
              >
                <span className="text-4xl font-black text-slate-300 group-hover:text-violet-600 transition-colors block mb-3">
                  {step.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. WHY CHOOSE US */}
      <section className="py-20 bg-slate-50 relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why Business Leaders Choose <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">NSK Digital Agency</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-violet-50 text-violet-600 inline-block border border-violet-200">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. CLIENT REVIEWS TESTIMONIALS SLIDER TEASER */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold mb-3 inline-block">
              Verified Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              What Our <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Clients Say About Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.slice(0, 2).map((test) => (
              <div key={test.id} className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 shadow-sm">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{test.review}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
                  <img 
                    src={test.avatar} 
                    alt={test.clientName} 
                    className="w-12 h-12 rounded-full object-cover border border-slate-200" 
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{test.clientName}</h4>
                    <p className="text-xs text-violet-700 font-bold">{test.clientTitle}, {test.companyName}</p>
                    <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Impact: {test.resultsAchieved}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. FINAL HIGH CONVERTING CALL TO ACTION BANNER */}
      <section className="py-20 bg-gradient-to-r from-violet-900 via-indigo-900 to-slate-900 border-t border-slate-200 relative overflow-hidden text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Ready To Double Your Business Revenue with <span className="text-amber-300">Proven Digital Funnels</span>?
          </h2>

          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto">
            Book a 1-on-1 growth strategy session directly with Founder <strong className="text-white">Aftab Hussain</strong>. We audit your ad funnels, website, and SEO strategy completely free.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-900 font-extrabold text-sm sm:text-base shadow-2xl transition-all hover:scale-105"
            >
              Request Free Proposal Now
            </button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Aftab Hussain, I would like to book my free digital growth strategy call.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2"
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
