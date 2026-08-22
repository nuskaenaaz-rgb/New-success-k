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
  Users
} from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [selectedTab, setSelectedTab] = useState<'all' | 'marketing' | 'web' | 'design' | 'video' | 'branding'>('all');

  const filteredServices = selectedTab === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedTab);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Megaphone': return <Megaphone className="w-6 h-6" />;
      case 'Search': return <Search className="w-6 h-6" />;
      case 'Code2': return <Code2 className="w-6 h-6" />;
      case 'Layout': return <Layout className="w-6 h-6" />;
      case 'Video': return <Video className="w-6 h-6" />;
      case 'PenTool': return <PenTool className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Image': return <Image className="w-6 h-6" />;
      case 'Film': return <Film className="w-6 h-6" />;
      case 'MessageCircle': return <MessageCircle className="w-6 h-6" />;
      case 'Mail': return <Mail className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'Share2': return <Share2 className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Page Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold inline-block">
            Our Complete Service Suite
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            High-Performance <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Digital Growth Services</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            From targeted ad funnels and local Google SEO to high-speed web code and reels video editing, we engineer complete business success.
          </p>
        </div>
      </section>

      {/* Category Tabs Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-3xl mx-auto">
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
              onClick={() => setSelectedTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedTab === tab.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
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
              className="group p-8 rounded-3xl bg-white border border-slate-200 hover:border-violet-400 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-violet-50 border border-violet-200 text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                    {getServiceIcon(service.iconName)}
                  </div>

                  {service.popular && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                      Popular Choice
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-slate-600 text-xs leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Included Features:</p>
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Starting At</span>
                  <span className="text-base font-black text-amber-600">{service.startingPrice}</span>
                </div>

                <button
                  onClick={() => onOpenQuoteModal(service.title)}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
                >
                  <span>Book Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
