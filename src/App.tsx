import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuoteModal } from './components/QuoteModal';
import { SEOHead } from './components/SEOHead';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Pricing } from './pages/Pricing';
import { Portfolio } from './pages/Portfolio';
import { Testimonials } from './pages/Testimonials';
import { FAQ } from './pages/FAQ';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { SitemapRobots } from './pages/SitemapRobots';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigate = (page: PageRoute) => {
    setIsLoading(true);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  const handleOpenQuoteModal = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setQuoteModalOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'about':
        return <About onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'services':
        return <Services onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'portfolio':
        return <Portfolio onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'testimonials':
        return <Testimonials onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'faq':
        return <FAQ onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'blog':
        return <Blog onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} onOpenQuoteModal={handleOpenQuoteModal} />;
      case 'privacy-policy':
        return <PrivacyPolicy onNavigate={handleNavigate} />;
      case 'terms-conditions':
        return <TermsConditions onNavigate={handleNavigate} />;
      case 'sitemap-robots':
        return <SitemapRobots onNavigate={handleNavigate} />;
      default:
        return <NotFound onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-300 selection:text-slate-950 flex flex-col justify-between">
      
      {/* Dynamic SEO Meta Head & Json-LD Schema */}
      <SEOHead currentPage={currentPage} />

      {/* Top Page Transition Loading Bar */}
      {isLoading && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 via-indigo-600 to-amber-500 z-50 animate-pulse"></div>
      )}

      {/* Navigation Bar */}
      <Navbar 
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />

      {/* Main Page View Content */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Action Buttons (WhatsApp, Call, Scroll Top) */}
      <FloatingActions />

      {/* Strategy Quote Modal */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedService={preselectedService}
      />

    </div>
  );
}
