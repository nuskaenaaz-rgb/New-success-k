import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';
import { PortfolioProject, PageRoute } from '../types';
import { ExternalLink, X } from 'lucide-react';

interface PortfolioProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    filterCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filterCategory);

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Proven Performance
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            Client Success &amp;{' '}
            <span className="text-metallic-accent">Digital Case Studies</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Explore verified campaign results, high-converting websites, and brand identities engineered by New Success Key Digital Agency.
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#F7F8FA] border border-slate-200 max-w-2xl mx-auto">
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
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-[#0B1324] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1324] hover:bg-white'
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
              className="luxury-card group overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div>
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
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.14em]">
                      {proj.clientIndustry}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#0B1324] tracking-tight mt-0.5">
                      {proj.title}
                    </h3>
                  </div>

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

              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="w-full py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 hover:bg-[#0B1324] hover:border-[#0B1324] hover:text-white text-[#0B1324] text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1324]/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto text-[#0B1324]">
            <div className="relative h-64 overflow-hidden bg-slate-100">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study details"
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/95 text-[#0B1324] hover:bg-white border border-slate-200 shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#F7F8FA] text-slate-700 border border-slate-200">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B1324] mt-3">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-slate-600 font-semibold mt-1">
                  Client: {selectedProject.clientName} ({selectedProject.clientIndustry})
                </p>
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">
                  Key Results Achieved
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.results.map((r, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-[#F7F8FA] border border-slate-200 text-center"
                    >
                      <p className="text-lg font-extrabold text-[#0B1324] font-mono-num">
                        {r.value}
                      </p>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-[#F7F8FA] border border-slate-200 text-slate-700"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenQuoteModal();
                  }}
                  className="cta-button-artistic !py-2.5 !px-6 !text-xs cursor-pointer"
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
