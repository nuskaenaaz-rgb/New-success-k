export type PageRoute = 
  | 'home'
  | 'about'
  | 'services'
  | 'pricing'
  | 'portfolio'
  | 'testimonials'
  | 'faq'
  | 'blog'
  | 'contact'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'sitemap-robots'
  | '404';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'marketing' | 'web' | 'design' | 'video' | 'branding';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  popular?: boolean;
  features: string[];
  startingPrice?: string;
}

export interface MonthlyPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  badge?: string;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
}

export interface WebsitePackage {
  id: string;
  name: string;
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface AddonPackage {
  title: string;
  price: string;
  type: string;
  description: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'web' | 'meta-ads' | 'google-ads' | 'seo' | 'branding' | 'video';
  categoryLabel: string;
  clientName: string;
  clientIndustry: string;
  image: string;
  description: string;
  results: { label: string; value: string }[];
  tags: string[];
  liveUrl?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientTitle: string;
  companyName: string;
  rating: number;
  avatar: string;
  review: string;
  resultsAchieved: string;
  serviceUsed: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  category: 'general' | 'services' | 'pricing' | 'process' | 'support';
  question: string;
  answer: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
}
