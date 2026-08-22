import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/agencyData';
import { BlogPost, PageRoute } from '../types';
import { 
  User, 
  Calendar, 
  Clock, 
  ArrowRight, 
  X
} from 'lucide-react';

interface BlogProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-bold inline-block">
            Growth Knowledge Base
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Digital Marketing & <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Strategy Insights</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Actionable ad scaling frameworks, Local SEO tactics, and conversion hacks written by Founder Aftab Hussain.
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePost(post)}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-violet-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-violet-700 border border-slate-200 shadow-sm">
                    {post.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700"><User className="w-3 h-3 text-amber-600" />{post.author}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setActivePost(post)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-violet-600 hover:text-white text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto text-slate-900">
            
            <div className="relative h-64 overflow-hidden bg-slate-100">
              <img 
                src={activePost.image} 
                alt={activePost.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-slate-700 hover:bg-white border border-slate-200 shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-800 border border-violet-200">
                  {activePost.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{activePost.title}</h2>
                <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                  <span>Author: <strong className="text-slate-800">{activePost.author}</strong></span>
                  <span>Published: {activePost.date}</span>
                </div>
              </div>

              <div className="text-slate-700 text-xs sm:text-sm leading-relaxed space-y-4 border-t border-slate-100 pt-6">
                <div className="whitespace-pre-line">
                  {activePost.content}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {activePost.tags.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 text-slate-700">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setActivePost(null);
                    onOpenQuoteModal();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
                >
                  Implement This Strategy
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
