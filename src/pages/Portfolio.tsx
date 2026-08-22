import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';
import { PortfolioProject, PageRoute } from '../types';
import { 
  ExternalLink, 
  X
} from 'lucide-react';

interface PortfolioProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = filterCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === filterCategory);

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold inline-block">
            Proven Performance
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Client Success & <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Digital Case Studies</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Explore verified campaign results, high-converting websites, and brand identities engineered by New Success Key Digital Agency.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-slate-100 border border-slate-200 max-w-2xl mx-auto">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'meta-ads', label: 'Meta FB/Insta Ads' },
            { id: 'google-ads', label: 'Google PPC' },
            { id: 'seo', label: 'SEO & Google Maps' },
            { id: 'web', label: 'Web Development' },
            { id: 'video', label: 'Reels Video' },
            { id: 'branding', label: 'Brand Identity' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterCategory === cat.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-100">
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
                  <div>
                    <span className="text-[10px] text-amber-700 font-bold uppercase tracking-wider">{proj.clientIndustry}</span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                      {proj.title}
                    </h3>
                  </div>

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

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <span>View Case Study Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Detail Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto text-slate-900">
            
            <div className="relative h-64 overflow-hidden bg-slate-100">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-slate-700 hover:bg-white border border-slate-200 shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-800 border border-violet-200">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">{selectedProject.title}</h3>
                <p className="text-xs text-violet-700 font-bold mt-1">Client: {selectedProject.clientName} ({selectedProject.clientIndustry})</p>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Key Results Achieved</h4>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.results.map((r, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                      <p className="text-lg font-black text-violet-700">{r.value}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 text-slate-700">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenQuoteModal();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
                >
                  Replicate Similar Results
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
