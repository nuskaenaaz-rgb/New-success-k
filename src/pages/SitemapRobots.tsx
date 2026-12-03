import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Globe, Code, Copy, Check, ArrowLeft } from 'lucide-react';

interface SitemapProps {
  onNavigate: (page: PageRoute) => void;
}

export const SitemapRobots: React.FC<SitemapProps> = ({ onNavigate }) => {
  const [copiedSitemap, setCopiedSitemap] = useState(false);
  const [copiedRobots, setCopiedRobots] = useState(false);

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${window.location.origin}/</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>1.00</priority>
  </url>
  <url>
    <loc>${window.location.origin}/about</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>${window.location.origin}/services</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.90</priority>
  </url>
  <url>
    <loc>${window.location.origin}/pricing</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.90</priority>
  </url>
  <url>
    <loc>${window.location.origin}/portfolio</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${window.location.origin}/testimonials</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.75</priority>
  </url>
  <url>
    <loc>${window.location.origin}/faq</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.70</priority>
  </url>
  <url>
    <loc>${window.location.origin}/blog</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>${window.location.origin}/contact</loc>
    <lastmod>2026-07-24</lastmod>
    <priority>0.85</priority>
  </url>
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: ${window.location.origin}/sitemap.xml`;

  const copyToClipboard = (text: string, isSitemap: boolean) => {
    navigator.clipboard.writeText(text);
    if (isSitemap) {
      setCopiedSitemap(true);
      setTimeout(() => setCopiedSitemap(false), 2000);
    } else {
      setCopiedRobots(true);
      setTimeout(() => setCopiedRobots(false), 2000);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-800 bg-white">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#0B1324] hover:text-slate-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </button>

      <div className="border-b border-slate-200 pb-6 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Vercel Deployment &amp; SEO Config
        </p>
        <h1 className="text-3xl font-extrabold text-[#0B1324]">
          Sitemap.xml &amp; Robots.txt Config
        </h1>
        <p className="text-xs text-slate-500">
          Ready for Vercel deployment &amp; Search Console indexing.
        </p>
      </div>

      <div className="space-y-8">
        {/* Sitemap Box */}
        <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0B1324] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#0B1324]" />
              <span>sitemap.xml</span>
            </h3>
            <button
              onClick={() => copyToClipboard(sitemapXml, true)}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs text-[#0B1324] font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              {copiedSitemap ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedSitemap ? 'Copied' : 'Copy XML'}</span>
            </button>
          </div>
          <pre className="p-4 rounded-xl bg-white text-[11px] font-mono text-slate-800 overflow-x-auto max-h-48 border border-slate-200">
            {sitemapXml}
          </pre>
        </div>

        {/* Robots Box */}
        <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0B1324] flex items-center gap-2">
              <Code className="w-4 h-4 text-[#0B1324]" />
              <span>robots.txt</span>
            </h3>
            <button
              onClick={() => copyToClipboard(robotsTxt, false)}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs text-[#0B1324] font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              {copiedRobots ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedRobots ? 'Copied' : 'Copy TXT'}</span>
            </button>
          </div>
          <pre className="p-4 rounded-xl bg-white text-[11px] font-mono text-slate-800 overflow-x-auto border border-slate-200">
            {robotsTxt}
          </pre>
        </div>
      </div>
    </div>
  );
};
