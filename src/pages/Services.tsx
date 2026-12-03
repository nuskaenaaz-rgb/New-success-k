import React, { useState } from 'react';
import { SERVICES } from '../data/agencyData';
import { PageRoute } from '../types';
import {
  Megaphone,
  Search,
  Code2,
  Layout,
  Video,
  PenTool,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  TrendingUp,
  MessageCircle,
  Share2,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  Image,
  Film,
  Mail,
  Users,
} from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  const [selectedTab, setSelectedTab] = useState<
    'all' | 'marketing' | 'web' | 'design' | 'video' | 'branding'
  >('all');

  const filteredServices =
    selectedTab === 'all' ? SERVICES : SERVICES.filter((s) => s.category === selectedTab);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Megaphone':
        return <Megaphone className="w-5 h-5" />;
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Video':
        return <Video className="w-5 h-5" />;
      case 'PenTool':
        return <PenTool className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Image':
        return <Image className="w-5 h-5" />;
      case 'Film':
        return <Film className="w-5 h-5" />;
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5" />;
      case 'Mail':
        return <Mail className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Share2':
        return <Share2 className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Page Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Our Complete Service Suite
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            High-Performance{' '}
            <span className="text-metallic-accent">Digital Growth Services</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            From targeted ad funnels and local Google SEO to high-speed web code and reels video editing, we engineer complete business success.
          </p>
        </div>
      </section>

      {/* Category Tabs Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-[#F7F8FA] border border-slate-200 max-w-3xl mx-auto">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'marketing', label: 'Paid Ads & SMM' },
            { id: 'web', label: 'Web Dev & Landing' },
            { id: 'design', label: 'Graphic & Logo' },
            { id: 'video', label: 'Video & Reels' },
            { id: 'branding', label: 'Branding & Lead Gen' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setSelectedTab(
                  tab.id as 'all' | 'marketing' | 'web' | 'design' | 'video' | 'branding'
                )
              }
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTab === tab.id
                  ? 'bg-[#0B1324] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1324] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="luxury-card group p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] group-hover:bg-[#0B1324] group-hover:text-white group-hover:border-[#0B1324] transition-colors">
                    {getServiceIcon(service.iconName)}
                  </div>

                  {service.popular && (
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-[#0B1324] border border-slate-200">
                      Popular Choice
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-[#0B1324] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Included Features:
                  </p>
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1324] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-[0.14em] block font-bold">
                    Starting At
                  </span>
                  <span className="text-base font-extrabold text-[#0B1324] font-mono-num">
                    {service.startingPrice}
                  </span>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(service.title)}
                  className="cta-button-artistic !py-2.5 !px-4 !text-xs cursor-pointer"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
