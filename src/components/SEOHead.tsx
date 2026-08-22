import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/agencyData';

interface SEOHeadProps {
  currentPage: PageRoute;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ currentPage }) => {
  const getPageMeta = (page: PageRoute) => {
    switch (page) {
      case 'home':
        return {
          title: "NEW SUCCESS KEY DIGITAL AGENCY | Digital Marketing & Web Agency by Aftab Hussain",
          description: "Top Digital Marketing Agency in Sambhal, UP India by Aftab Hussain. High ROAS Meta Ads, Google PPC, Website Development, SEO, & Social Media Growth.",
          keywords: "Digital Marketing Agency, Web Development, Meta Ads, Google Ads, SEO, Aftab Hussain, New Success Key Digital Agency, Sambhal, Uttar Pradesh"
        };
      case 'about':
        return {
          title: "About Us | NEW SUCCESS KEY DIGITAL AGENCY - Founder Aftab Hussain",
          description: "Learn about New Success Key Digital Agency, led by Founder Aftab Hussain (Mohammed Kasim). Discover our story, mission, and client-first ROI growth philosophy.",
          keywords: "About NSK Digital Agency, Aftab Hussain Founder, Digital Agency Story, Marketing Agency India"
        };
      case 'services':
        return {
          title: "Our Digital Services | Meta Ads, Web Design, SEO, Graphic & Video",
          description: "Explore 25+ premium digital marketing services: Facebook Ads, Google PPC, High-Speed Web Development, Local SEO, Logo Design, & Reels Video Editing.",
          keywords: "Meta Ads Management, Google Ads PPC, Web Development Services, Logo Design, Video Editing, Local SEO"
        };
      case 'pricing':
        return {
          title: "Pricing Packages | Monthly Digital Growth & Website Development Plans",
          description: "Affordable & transparent pricing starting ₹2,999/month. Website packages from ₹7,999. Logo design starting ₹999. High ROAS guarantee.",
          keywords: "Digital Marketing Packages, Website Design Price India, Meta Ads Cost, SEO Packages India"
        };
      case 'portfolio':
        return {
          title: "Our Work & Case Studies | NEW SUCCESS KEY DIGITAL AGENCY",
          description: "See how we achieved 6.2x ROAS for real estate, #1 Google Map Pack ranking for healthcare clinics, and 200% sales growth for ecommerce brands.",
          keywords: "Digital Marketing Portfolio, Web Design Case Studies, Meta Ads Case Study, SEO Success Stories"
        };
      case 'testimonials':
        return {
          title: "Client Testimonials & Reviews | NEW SUCCESS KEY DIGITAL AGENCY",
          description: "Read 5-star verified reviews from business owners, clinic directors, and real estate founders across India who scaled with Aftab Hussain.",
          keywords: "NSK Digital Agency Reviews, Client Testimonials, Aftab Hussain Reviews"
        };
      case 'faq':
        return {
          title: "Frequently Asked Questions (FAQ) | NEW SUCCESS KEY DIGITAL AGENCY",
          description: "Find answers regarding our monthly digital marketing plans, ad spend budget, web development delivery timeframes, and founder consulting.",
          keywords: "Digital Agency FAQ, Marketing Questions, Website Delivery Time"
        };
      case 'blog':
        return {
          title: "Digital Growth Blog | Meta Ads, SEO Hacks & Web Strategy 2026",
          description: "Master digital marketing in 2026. Actionable guides on Meta Facebook Ads scale, Google Map Pack rankings, and sub-1 second website speed.",
          keywords: "Digital Marketing Blog 2026, Meta Ads Scaling Guide, Local SEO Checklist, Web Speed Tips"
        };
      case 'contact':
        return {
          title: "Contact Us | NEW SUCCESS KEY DIGITAL AGENCY - Phone +91 9457113209",
          description: "Get in touch with Founder Aftab Hussain. Call or WhatsApp +91 9457113209, Email nuskaenaaz@gmail.com, or visit us in Sambhal, UP India.",
          keywords: "Contact Digital Agency, Aftab Hussain Phone Number, WhatsApp Marketing Inquiry"
        };
      case 'privacy-policy':
        return {
          title: "Privacy Policy | NEW SUCCESS KEY DIGITAL AGENCY",
          description: "Official privacy policy regarding client data protection, cookie policy, and lead form security at New Success Key Digital Agency.",
          keywords: "Privacy Policy Digital Agency"
        };
      case 'terms-conditions':
        return {
          title: "Terms & Conditions | NEW SUCCESS KEY DIGITAL AGENCY",
          description: "Official terms and conditions governing agency service agreements, campaign scopes, and billing policies.",
          keywords: "Terms and Conditions Digital Marketing"
        };
      default:
        return {
          title: "NEW SUCCESS KEY DIGITAL AGENCY | Unlocking Digital Growth",
          description: "Complete Digital Marketing, Web Development, and Business Growth Solutions.",
          keywords: "Digital Marketing, Web Design, SEO"
        };
    }
  };

  const meta = getPageMeta(currentPage);

  useEffect(() => {
    // Update Document Title
    document.title = meta.title;

    // Update Meta Description
    let metaDescEl = document.querySelector('meta[name="description"]');
    if (!metaDescEl) {
      metaDescEl = document.createElement('meta');
      metaDescEl.setAttribute('name', 'description');
      document.head.appendChild(metaDescEl);
    }
    metaDescEl.setAttribute('content', meta.description);

    // Helper to set or create meta tag
    const setMetaTag = (property: string, content: string, isProperty = true) => {
      const selector = isProperty ? `meta[property="${property}"]` : `meta[name="${property}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (isProperty) {
          el.setAttribute('property', property);
        } else {
          el.setAttribute('name', property);
        }
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Update Open Graph & Twitter Meta Tags
    setMetaTag('og:title', meta.title);
    setMetaTag('og:description', meta.description);
    setMetaTag('og:url', window.location.href);
    setMetaTag('twitter:title', meta.title, false);
    setMetaTag('twitter:description', meta.description, false);

    // Schema.org Structured Data Injection
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": COMPANY_INFO.name,
      "alternateName": "NSK Digital Agency",
      "description": COMPANY_INFO.tagline,
      "url": window.location.origin,
      "telephone": COMPANY_INFO.phone,
      "email": COMPANY_INFO.email,
      "founder": {
        "@type": "Person",
        "name": COMPANY_INFO.founder,
        "jobTitle": COMPANY_INFO.founderTitle
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Village Bhartal Sirsi",
        "addressLocality": "District Sambhal",
        "addressRegion": "Uttar Pradesh",
        "addressCountry": "India"
      },
      "priceRange": "₹2999 - ₹39999",
      "openingHours": "Mo-Sa 09:00-20:00"
    };

    let scriptEl = document.getElementById('json-ld-schema');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'json-ld-schema';
      scriptEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemaData);

  }, [currentPage, meta]);

  return null;
};
