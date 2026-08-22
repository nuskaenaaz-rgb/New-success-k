import founderImg from '../assets/images/founder_aftab_user.jpg';
import heroImg from '../assets/images/agency_hero_banner_1784898190433.jpg';

import { 
  MonthlyPlan, 
  WebsitePackage, 
  AddonPackage, 
  ServiceItem, 
  PortfolioProject, 
  TestimonialItem, 
  BlogPost, 
  FAQItem 
} from '../types';

export const COMPANY_INFO = {
  name: "NEW SUCCESS KEY DIGITAL AGENCY",
  tagline: "Unlocking Infinite Digital Growth & High-Converting Business Success",
  shortName: "NSK Digital Agency",
  founder: "Aftab Hussain (Mohammed Kasim)",
  founderTitle: "Founder & Lead Digital Growth Strategist",
  phone: "+91 9457113209",
  whatsappNumber: "919457113209",
  email: "nskda.help@gmail.com",
  address: "Village Bhartal Sirsi, District Sambhal, Uttar Pradesh, India",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55883.33230140228!2d78.5085!3d28.5833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390b33ef2829241b%3A0x6b7713d33383e9b0!2sSirsi%2C%20Sambhal%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  founderImage: founderImg,
  founderImageFallback: "https://i.ibb.co/Fb8FCYYp/IMG20260326175139.jpg",
  heroImage: heroImg,
  experienceYears: 5,
  projectsCompleted: 450,
  clientSatisfaction: "99.2%",
  avgRoas: "4.8x",
  activeClients: 85
};

export const SERVICES: ServiceItem[] = [
  // Digital Marketing & Ads
  {
    id: "meta-ads",
    title: "Meta Facebook & Instagram Ads",
    category: "marketing",
    shortDesc: "Laser-targeted lead generation, ecommerce sales, and retargeting campaigns on FB & Insta.",
    fullDesc: "We build ultra-high converting ad funnels on Meta platform with custom audience lookalikes, creative A/B testing, and ROAS-focused budget allocation.",
    iconName: "Megaphone",
    popular: true,
    startingPrice: "₹3,999/mo",
    features: [
      "Custom Audience Targeting & Lookalikes",
      "Ad Creative & Copywriting Included",
      "Pixel Setup & Conversions API",
      "A/B Testing & Daily Optimization",
      "Weekly & Monthly ROAS Reporting"
    ]
  },
  {
    id: "google-ads",
    title: "Google Ads & PPC Campaigns",
    category: "marketing",
    shortDesc: "Capture high-intent buyers searching directly for your products and local services on Google.",
    fullDesc: "Dominate search results with Google Search Ads, Display Banners, Shopping campaigns, and Performance Max funnels designed for instant sales.",
    iconName: "Search",
    popular: true,
    startingPrice: "₹4,999/mo",
    features: [
      "High-Intent Keyword Research",
      "Google Search, Display & PMax",
      "Negative Keyword Filtering",
      "Negative Match Strategy to save budget",
      "Conversion Tracking & Lead Setup"
    ]
  },
  {
    id: "youtube-ads",
    title: "YouTube Video Advertising",
    category: "marketing",
    shortDesc: "Engage millions of viewers with skippable & in-stream video ads that drive brand recall.",
    fullDesc: "Scale your reach with compelling YouTube video ad placements targeting specific channels, topics, and viewer demographics.",
    iconName: "Youtube",
    startingPrice: "₹4,999/mo",
    features: [
      "Targeted Video Ad Placements",
      "In-Stream & Bumper Ad Setup",
      "Audience Interest & Keyword Targeting",
      "Call-To-Action Overlay Design",
      "Analytics & Viewer Retention Tracking"
    ]
  },
  {
    id: "social-media-marketing",
    title: "Social Media Management (SMM)",
    category: "marketing",
    shortDesc: "Complete handling of Instagram, Facebook, LinkedIn, & YouTube content and growth.",
    fullDesc: "Build an active, loyal brand community with curated monthly content calendars, custom graphic posts, reel scripts, and direct follower engagement.",
    iconName: "Share2",
    popular: true,
    startingPrice: "₹3,999/mo",
    features: [
      "12-20 High Quality Posts/Month",
      "Custom Graphic Design & Captions",
      "Hashtag & Keyword Strategy",
      "Reel Editing & Short Videos",
      "Community Comment & DM Engagement"
    ]
  },
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    category: "marketing",
    shortDesc: "Rank #1 on Google organically with technical, on-page, and high-authority link building.",
    fullDesc: "Sustainable organic growth that drives consistent free traffic to your website month after month without paying for ads.",
    iconName: "TrendingUp",
    popular: true,
    startingPrice: "₹5,999/mo",
    features: [
      "In-Depth Site Audit & Competitor Mapping",
      "Technical SEO & Speed Optimization",
      "High Authority Backlink Building",
      "Content Keyword Mapping & Blog Posts",
      "Monthly Keyword Ranking Reports"
    ]
  },
  {
    id: "local-seo",
    title: "Local SEO & Google Business Profile",
    category: "marketing",
    shortDesc: "Dominate local Google Map Pack rankings for customers searching near your physical area.",
    fullDesc: "Get more phone calls, foot traffic, and direction requests for local shops, clinics, showrooms, and service agencies.",
    iconName: "MapPin",
    startingPrice: "₹2,999/mo",
    features: [
      "Google Business Profile Setup & Verification",
      "Local Citation & NAPs Consistency",
      "Geotagged Photo Uploads & Reviews Strategy",
      "Local Keyword Optimization",
      "Weekly Posts & Q&A Management"
    ]
  },

  // Web Design & Dev
  {
    id: "website-design",
    title: "UI/UX & Web Design",
    category: "web",
    shortDesc: "Modern, ultra-luxurious visual design crafted specifically for maximum brand impact.",
    fullDesc: "We design sleek, glassmorphic interactive wireframes and web layouts with immaculate typography and user-centered conversion flows.",
    iconName: "Layout",
    startingPrice: "₹7,999",
    features: [
      "Figma Prototype & Design System",
      "Mobile-First Responsive Layouts",
      "Micro-Interactions & Glassmorphism",
      "Conversion Rate Optimization (CRO)",
      "Dark & Light Mode Themes"
    ]
  },
  {
    id: "website-development",
    title: "Full-Stack Web Development",
    category: "web",
    shortDesc: "High-speed React, Vite, Next.js, and WordPress websites tailored to your exact business.",
    fullDesc: "Lightning-fast page speeds (95+ score), flawless mobile responsiveness, dynamic API integrations, and secure architecture.",
    iconName: "Code2",
    popular: true,
    startingPrice: "₹14,999",
    features: [
      "Custom Clean Code Development",
      "Fast Loading Speeds & Vercel/Cloud Deploy",
      "Admin Panel & Content Management",
      "SSL Certificate & Security Hardening",
      "WhatsApp & Direct Call Integration"
    ]
  },
  {
    id: "landing-page",
    title: "High-Converting Landing Pages",
    category: "web",
    shortDesc: "Single-focused, persuasive sales pages built to maximize leads for ad campaigns.",
    fullDesc: "Engineered specifically to transform paid ad traffic into active phone inquiries, lead submissions, and direct purchases.",
    iconName: "Zap",
    popular: true,
    startingPrice: "₹4,999",
    features: [
      "Psychology-Driven Copy Structure",
      "Instant Load Time Sub-1 Second",
      "Embedded Lead Forms & Instant WhatsApp",
      "A/B Split Test Ready",
      "Analytics & Pixel Integration"
    ]
  },
  {
    id: "ecommerce-website",
    title: "E-commerce Online Store",
    category: "web",
    shortDesc: "Full-featured online shop with payment gateway, inventory management, and cart abandoned recovery.",
    fullDesc: "Sell nationwide or globally with instant Razorpay/Stripe checkout, order tracking, product filtering, and WhatsApp notification alerts.",
    iconName: "ShoppingBag",
    startingPrice: "₹39,999",
    features: [
      "Unlimited Product Upload Capability",
      "Razorpay / UPI / COD Payment Gateways",
      "Automated WhatsApp Order Confirmation",
      "Inventory & Order Tracking System",
      "Coupon Codes & Bulk Discounts"
    ]
  },

  // Graphic Design & Branding
  {
    id: "logo-design",
    title: "Logo Design & Vector Brandmark",
    category: "design",
    shortDesc: "Distinctive, iconic logo designs that define your company's prestige and market authority.",
    fullDesc: "Receive complete vector AI/EPS/SVG assets, monogram versions, light/dark backgrounds, and social media profile icons.",
    iconName: "PenTool",
    startingPrice: "₹999",
    features: [
      "3-5 Unique Initial Concepts",
      "High-Res PNG, JPG, SVG & Vector Files",
      "Dark, Light & Monogram Variations",
      "Favicon & Profile Sizes Included",
      "100% Full Commercial Rights"
    ]
  },
  {
    id: "brand-identity",
    title: "Complete Brand Identity & Guidelines",
    category: "branding",
    shortDesc: "Cohesive typography, color palette, brand book, business cards, and stationery design.",
    fullDesc: "Ensure every customer touchpoint reflects luxury, trust, and professional distinction across digital and print mediums.",
    iconName: "ShieldCheck",
    popular: true,
    startingPrice: "₹4,999",
    features: [
      "Brand Style Guide Book (PDF)",
      "Color Palette & Font System",
      "Business Cards & Letterhead",
      "Social Media Branding Kit",
      "Email Signature & Envelope Design"
    ]
  },
  {
    id: "social-media-post-design",
    title: "Graphic & Poster Post Design",
    category: "design",
    shortDesc: "Eye-catching banners, promotional posters, story graphics, and ad visuals.",
    fullDesc: "Custom designed social media graphics created in 4K resolution using Adobe Photoshop & Illustrator.",
    iconName: "Image",
    startingPrice: "₹2,999",
    features: [
      "Custom HD Poster & Banner Design",
      "Instagram Feed & Story Templates",
      "Offer & Festival Promotion Banners",
      "Product Showcase Graphics",
      "Fast 24-48 Hour Turnaround"
    ]
  },

  // Video Editing & Reels
  {
    id: "video-editing",
    title: "Pro Video & Reels Editing",
    category: "video",
    shortDesc: "High-engagement Instagram Reels, YouTube Shorts, and promo video edits.",
    fullDesc: "Dynamic captions, trending sound design, seamless jump cuts, b-roll footage, and sound effects that maximize watch time.",
    iconName: "Video",
    popular: true,
    startingPrice: "₹1,499",
    features: [
      "Animated Word-by-Word Subtitles",
      "Sound Effects (SFX) & Audio Clean Up",
      "Motion Graphics & Lower Thirds",
      "Color Grading & Cinematic FX",
      "Optimized for Reels, Shorts & TikTok"
    ]
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics & 2D Animations",
    category: "video",
    shortDesc: "Engaging animated explainer videos, logo reveals, and dynamic motion promotions.",
    fullDesc: "Transform complex business ideas into visually captivating 2D motion graphics that simplify product benefits.",
    iconName: "Film",
    startingPrice: "₹3,999",
    features: [
      "Custom Vector Character Animation",
      "Animated Logo Stings & Intros",
      "Kinetic Typography Videos",
      "Professional Voiceover Sync",
      "Full HD 1080p & 4K Export"
    ]
  },

  // Direct Marketing & Lead Generation
  {
    id: "whatsapp-marketing",
    title: "WhatsApp API Automation & Bulk Blast",
    category: "marketing",
    shortDesc: "Broadcast green-tick official WhatsApp updates, promo catalogs, and automated chatbot flows.",
    fullDesc: "Achieve 98% open rates by communicating with your customers directly inside their primary messaging application.",
    iconName: "MessageCircle",
    popular: true,
    startingPrice: "₹1,999/mo",
    features: [
      "Official WhatsApp Business API Setup",
      "Automated Welcome & FAQ Auto-Responders",
      "Interactive Button & List Messages",
      "Broadcast Campaign Scheduler",
      "Click-to-WhatsApp Ad Integration"
    ]
  },
  {
    id: "email-marketing",
    title: "Email Marketing & Drip Campaigns",
    category: "marketing",
    shortDesc: "Automated welcome series, newsletter broadcasts, and customer re-engagement funnels.",
    fullDesc: "Nurture cold leads into repeat buyers with beautifully designed HTML email newsletters and trigger-based drip automation.",
    iconName: "Mail",
    startingPrice: "₹2,999/mo",
    features: [
      "Custom Responsive Email Templates",
      "Drip Campaign Flow Setup",
      "Spam Filter & Inbox Delivery Optimization",
      "List Segmentation & Lead Magnet Funnels",
      "Open Rate & Click-Through Analytics"
    ]
  },
  {
    id: "lead-generation",
    title: "B2B & B2C Lead Generation",
    category: "marketing",
    shortDesc: "High-quality, qualified sales leads delivered directly to your WhatsApp and CRM daily.",
    fullDesc: "Stop chasing clients. We build specialized lead acquisition funnels that deliver pre-vetted prospects ready to buy.",
    iconName: "Users",
    popular: true,
    startingPrice: "₹4,999/mo",
    features: [
      "Pre-Qualified Lead Qualification Questions",
      "Instant Lead Alert Notifications",
      "CRM & Google Sheets Auto-Sync",
      "Targeted Industry & B2B Profiling",
      "Conversion Copy & Lead Magnet Creation"
    ]
  }
];

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: "starter-plan",
    name: "Starter Plan",
    price: "₹2,999",
    period: "/month",
    description: "Ideal for small local businesses, startups, and personal brand kickstarters.",
    badge: "Startup Friendly",
    features: [
      "Social Media Management (8 Posts/Mo)",
      "Basic Google Business Profile Setup",
      "1 Promotional Reel/Video Edit",
      "Meta Ads Campaign Setup & Monitoring",
      "Basic Graphic Banners & Story Designs",
      "Monthly Growth Analytics Report",
      "WhatsApp & Phone Support"
    ],
    ctaText: "Get Started Now"
  },
  {
    id: "business-plan",
    name: "Business Plan",
    price: "₹7,999",
    period: "/month",
    description: "Most popular choice for growing SMBs aiming for steady lead flow and visibility.",
    isPopular: true,
    badge: "Most Popular",
    features: [
      "Social Media Management (15 Posts/Mo)",
      "3 High-Engagement Reels Video Edits",
      "Meta Ads + Instagram Ads Management",
      "Google Ads Search Setup",
      "Local SEO & GBP Ranking Management",
      "Weekly Ad Optimization & Budget Tuning",
      "Monthly SEO & Conversion Audit",
      "Dedicated Account Manager Support"
    ],
    ctaText: "Choose Business Plan"
  },
  {
    id: "professional-plan",
    name: "Professional Plan",
    price: "₹14,999",
    period: "/month",
    description: "Accelerate aggressive brand expansion with multi-channel ad funnels.",
    badge: "High Growth",
    features: [
      "Complete Social Media SMM (25 Posts/Mo)",
      "6 Cinematic Reels & Motion Graphics Edits",
      "Full Meta + Google + YouTube Ads Management",
      "Complete On-Page & Technical SEO Optimization",
      "WhatsApp API Automation Setup",
      "Custom Lead Capture Landing Page Design",
      "Bi-Weekly Strategy Calls with Founder",
      "Priority 24/7 VIP Support"
    ],
    ctaText: "Scale With Pro"
  },
  {
    id: "premium-growth-plan",
    name: "Premium Growth Plan",
    price: "₹24,999",
    period: "/month",
    description: "Total dominance package for high-volume brands and established companies.",
    badge: "Market Dominance",
    features: [
      "Unlimited Social Content Strategy & Posts",
      "12 Pro Reels & High-Production Video Edits",
      "All Ad Channels (Meta, Google, YouTube, LinkedIn)",
      "Full SEO Dominance & Link Building Campaign",
      "Complete Web Maintenance & CRO Optimization",
      "Omnichannel Lead Funnel & CRM Integration",
      "1-on-1 Growth Consulting with Aftab Hussain",
      "Dedicated Creative & Media Buying Team"
    ],
    ctaText: "Claim Premium Growth"
  },
  {
    id: "enterprise-plan",
    name: "Enterprise Custom",
    price: "Custom",
    period: "Pricing",
    description: "Tailored multi-location solutions, custom app funnels, and enterprise scaling.",
    badge: "Custom Scale",
    features: [
      "Custom Multi-Brand Marketing Strategy",
      "Dedicated Full-Time In-House Growth Squad",
      "Custom API & Web Software Development",
      "Custom Ad Spend Scaling & ROI Guarantees",
      "Executive On-Site & Virtual Strategy Workshops",
      "SLA Contract & Custom Billing Options"
    ],
    ctaText: "Contact Founder Directly"
  }
];

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: "basic-web",
    name: "Basic Website",
    price: "₹7,999",
    deliveryTime: "3 - 5 Days",
    description: "Sleek, responsive 3-5 page business website for essential online presence.",
    features: [
      "3 to 5 Custom Pages (Home, About, Contact, etc.)",
      "Mobile First Responsive Glassmorphism Design",
      "Click-to-WhatsApp & Call Buttons Included",
      "Contact Form with Email Notifications",
      "Basic On-Page SEO & Fast Speed Setup",
      "1 Year Free Domain & Web Hosting Support Guidance"
    ]
  },
  {
    id: "business-web",
    name: "Business Website",
    price: "₹14,999",
    deliveryTime: "5 - 7 Days",
    isPopular: true,
    description: "Comprehensive 8-10 page custom corporate website with lead funnels.",
    features: [
      "Up to 10 Dynamic Pages & Service Layouts",
      "Ultra-Modern Luxury UI/UX Aesthetics",
      "Interactive Contact Forms & Quote Calculators",
      "Full SEO Meta Tag & Schema Markup Integration",
      "Social Media & Google Analytics Connection",
      "CMS Admin Panel for Easy Page Updates",
      "1 Month Free Website Maintenance & Bug Support"
    ]
  },
  {
    id: "premium-web",
    name: "Premium Website",
    price: "₹24,999",
    deliveryTime: "7 - 10 Days",
    description: "Custom high-performance web platform built for high lead generation.",
    features: [
      "Unlimited Custom Web Pages & Category Modules",
      "Bespoke Micro-Animations & Custom Cursor FX",
      "Advanced Lead Capture Funnels & CRM Sync",
      "Full Technical SEO Optimization (Score 95+)",
      "Blog System, FAQ Accordions, Portfolio Showcase",
      "Multi-Language / Currency Support Ready",
      "3 Months Free Web Support & Security Updates"
    ]
  },
  {
    id: "ecommerce-web",
    name: "Ecommerce Website",
    price: "Starting ₹39,999",
    deliveryTime: "10 - 14 Days",
    description: "Complete online storefront with payment gateway and inventory automation.",
    features: [
      "Full Online Store with Shopping Cart",
      "Razorpay / UPI / Credit Card Gateway Sync",
      "Automated Order Confirmation via WhatsApp",
      "Customer Account Dashboard & Order Tracking",
      "Product Coupon Codes & Flash Sales Setup",
      "High Security SSL & Automated Backup Shield"
    ]
  }
];

export const ADDON_PACKAGES: AddonPackage[] = [
  {
    title: "Logo Design",
    price: "Starting ₹999",
    type: "One-Time",
    description: "3 concepts, HD vector AI/SVG/PNG files, favicon, dark & light versions.",
    icon: "PenTool"
  },
  {
    title: "Graphic Design Package",
    price: "Starting ₹2,999",
    type: "One-Time / Monthly",
    description: "10 HD customized social media posters, promotional banners, & stories.",
    icon: "Image"
  },
  {
    title: "Video Editing",
    price: "Starting ₹1,499",
    type: "Per Video / Reel",
    description: "Pro Reels editing with word subtitles, SFX, trending audio & color grading.",
    icon: "Video"
  },
  {
    title: "Google Ads Management",
    price: "Starting ₹4,999/month",
    type: "Monthly Service",
    description: "Search, Display & Shopping campaign optimization for instant customer calls.",
    icon: "Search"
  },
  {
    title: "Meta Ads Management",
    price: "Starting ₹3,999/month",
    type: "Monthly Service",
    description: "Targeted Facebook & Instagram ads driving lead form submissions & orders.",
    icon: "Megaphone"
  },
  {
    title: "SEO Ranking Package",
    price: "Starting ₹5,999/month",
    type: "Monthly Service",
    description: "Complete technical SEO, keyword mapping & high authority backlink building.",
    icon: "TrendingUp"
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-1",
    title: "Luxury Real Estate Lead Machine",
    category: "meta-ads",
    categoryLabel: "Meta Ads & Lead Gen",
    clientName: "Skyline Realty Group",
    clientIndustry: "Real Estate",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Generated 340+ high-net-worth real estate buyer leads within 30 days using laser-targeted Facebook lead forms.",
    results: [
      { label: "Leads Generated", value: "340+" },
      { label: "Cost Per Lead", value: "₹185" },
      { label: "ROAS Impact", value: "6.2x" }
    ],
    tags: ["Meta Ads", "Lead Generation", "Real Estate", "Zapier Sync"]
  },
  {
    id: "proj-2",
    title: "Healthcare Clinic Local Dominance",
    category: "seo",
    categoryLabel: "Local SEO & Web",
    clientName: "Aarogya Multi-Specialty Clinic",
    clientIndustry: "Healthcare",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    description: "Ranked #1 on Google Map Pack for 'best dentist near me' and 'dental clinic', boosting daily patient appointments by 280%.",
    results: [
      { label: "Map Pack Position", value: "#1 Rank" },
      { label: "Organic Calls", value: "+280%" },
      { label: "Monthly Visits", value: "14,500+" }
    ],
    tags: ["Local SEO", "Google Business Profile", "Web Design", "Healthcare"]
  },
  {
    id: "proj-3",
    title: "E-commerce Fashion Brand Scale",
    category: "google-ads",
    categoryLabel: "Google Shopping & Meta",
    clientName: "Royal Couture India",
    clientIndustry: "Fashion Ecommerce",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    description: "Scaled monthly revenue from ₹2 Lakhs to ₹14 Lakhs in 90 days with Google Performance Max and Instagram Retargeting.",
    results: [
      { label: "Monthly Revenue", value: "₹14 Lakhs" },
      { label: "Blended ROAS", value: "5.4x" },
      { label: "Orders Delivered", value: "2,100+" }
    ],
    tags: ["Google PMax", "Instagram Shopping", "Shopify Web", "ROAS"]
  },
  {
    id: "proj-4",
    title: "Educational Institute Admissions Campaign",
    category: "web",
    categoryLabel: "Web Dev & Landing Pages",
    clientName: "Apex International Academy",
    clientIndustry: "Education",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    description: "Designed a lightning-fast admission portal with WhatsApp lead bot integration, securing 1,200+ online applications.",
    results: [
      { label: "Applications", value: "1,200+" },
      { label: "Page Load Time", value: "0.6 sec" },
      { label: "Conversion Rate", value: "14.2%" }
    ],
    tags: ["React Web", "WhatsApp Bot", "Landing Page", "Education"]
  },
  {
    id: "proj-5",
    title: "Viral Reels Campaign for Fitness Franchise",
    category: "video",
    categoryLabel: "Video Editing & Reels",
    clientName: "Pulse Gym Network",
    clientIndustry: "Fitness & Wellness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    description: "Produced 15 viral Instagram Reels reaching over 1.8 Million organic views, driving 450+ new gym membership signups.",
    results: [
      { label: "Total Reel Views", value: "1.8M+" },
      { label: "New Members", value: "450+" },
      { label: "Follower Growth", value: "+22,000" }
    ],
    tags: ["Reels Editing", "Motion Graphics", "Viral Growth", "SMM"]
  },
  {
    id: "proj-6",
    title: "Complete Corporate Brand Rebrand",
    category: "branding",
    categoryLabel: "Logo & Brand Identity",
    clientName: "Vanguard Tech Solutions",
    clientIndustry: "IT & Software",
    image: "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&w=1200&q=80",
    description: "Crafted a luxury corporate identity, vector logo, brand book, and executive stationery suite for a tech company.",
    results: [
      { label: "Brand Recall", value: "+300%" },
      { label: "Assets Created", value: "45+ Files" },
      { label: "Client Satisfaction", value: "100%" }
    ],
    tags: ["Logo Design", "Brand Guidelines", "Stationery", "Vector Art"]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    clientName: "Rajesh Malhotra",
    clientTitle: "Managing Director",
    companyName: "Malhotra Properties & Infra",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    review: "Aftab Hussain and his team at New Success Key Digital Agency transformed our real estate sales. Before working with them, our Facebook ads were bleeding money. Within 2 weeks, they reduced our cost per lead from ₹600 down to ₹185 with highly qualified buyers! Absolute genius digital team.",
    resultsAchieved: "340+ Verified Leads & 6.2x ROAS",
    serviceUsed: "Meta Facebook Ads & Funnel Setup"
  },
  {
    id: "test-2",
    clientName: "Priya Sharma",
    clientTitle: "Founder & Creative Director",
    companyName: "Velvet Elegance Boutique",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    review: "The website designed by NSK Digital Agency is pure perfection. It loads in less than a second, looks like a high-end international luxury site, and our online store sales doubled in month one! The WhatsApp order integration is super seamless.",
    resultsAchieved: "200% Revenue Increase in 30 Days",
    serviceUsed: "Ecommerce Web Design & Meta Ads"
  },
  {
    id: "test-3",
    clientName: "Dr. Alok Verma",
    clientTitle: "Senior Consultant Dentist",
    companyName: "Verma Dental Care Clinic",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80",
    review: "Their Local SEO service is incredible. We went from being invisible on Google Maps to ranking in the Top 3 positions across Sambhal & Moradabad regions. Our daily phone inquiries increased tremendously. Highly recommended!",
    resultsAchieved: "#1 Ranking on Google Map Pack",
    serviceUsed: "Local SEO & Google Business Profile"
  },
  {
    id: "test-4",
    clientName: "Vikramjit Singh",
    clientTitle: "Co-Founder",
    companyName: "Apex Logistics & Haulage",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    review: "Working directly with Aftab Hussain was a pleasure. He understands business economics, not just vanity ad metrics. They set up our Google Search PPC and lead form system flawlessly. Transparent weekly reports and solid ROI.",
    resultsAchieved: "450+ High Value B2B Inquiries",
    serviceUsed: "Google Ads & Lead Generation"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "How to Scale Meta Facebook Ads in 2026: The High ROAS Blueprint",
    slug: "how-to-scale-meta-facebook-ads-2026",
    category: "Paid Ads",
    author: "Aftab Hussain",
    date: "July 20, 2026",
    readTime: "6 min read",
    excerpt: "Discover the exact audience targeting, creative testing strategies, and WhatsApp funnel hacks that drive 5x+ ROAS for Indian businesses.",
    content: `
## Why Traditional Facebook Ads Stop Working
In 2026, Meta's algorithm relies heavily on creative differentiation and first-party conversion data. Simply relying on interest targeting is no longer enough.

### Key Strategies for 5x+ ROAS:
1. **Conversions API (CAPI) Integration**: Pass server-side events to ensure 100% accurate tracking despite iOS privacy blocks.
2. **Short-Form Reel Creatives**: Use dynamic user-generated style videos with bold on-screen subtitles.
3. **Click-To-WhatsApp Direct Funnels**: Eliminate friction by sending warm ad clicks directly into interactive WhatsApp Business conversations.
4. **Broad Targeting with Creative Filtering**: Let Meta's AI find your buyers using persuasive video copy rather than overly narrow interest pools.

*Want us to optimize your Meta ad campaigns? Contact New Success Key Digital Agency today!*
    `,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Meta Ads", "Facebook Advertising", "ROAS", "Lead Generation"]
  },
  {
    id: "blog-2",
    title: "Top 7 Reasons Why Your Business Needs a Glassmorphic High-Speed Website",
    slug: "reasons-why-business-needs-high-speed-website",
    category: "Web Development",
    author: "Aftab Hussain",
    date: "July 12, 2026",
    readTime: "5 min read",
    excerpt: "Speed is money. Learn how sub-1 second loading web pages combined with luxury design aesthetics turn casual visitors into paying customers.",
    content: `
## The 3-Second Drop-off Rule
Did you know that 53% of mobile users abandon a website if it takes longer than 3 seconds to load? Slow websites destroy paid advertising budgets.

### What Makes a Modern High-Converting Web Page?
- **Ultra-Fast Speed (Google PageSpeed 95+)**: Built with lightweight clean code (React & Vite).
- **Glassmorphism & Micro-Animations**: Delivers a high-end, premium corporate look that builds instant brand trust.
- **Sticky WhatsApp & One-Click Call Buttons**: Frictionless communication options for instant lead conversion.
- **On-Page Schema & SEO Architecture**: Helps Google understand your business services instantly.
    `,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    tags: ["Web Design", "PageSpeed", "SEO", "UI/UX"]
  },
  {
    id: "blog-3",
    title: "Google Business Profile Local SEO Guide: Rank #1 on Google Maps",
    slug: "google-business-profile-local-seo-guide",
    category: "Local SEO",
    author: "Aftab Hussain",
    date: "June 28, 2026",
    readTime: "7 min read",
    excerpt: "Dominate your city's local search results and get a non-stop stream of phone calls and foot traffic for your shop or clinic.",
    content: `
## The Power of the Google 3-Pack
When customers search for services near them, 70% of clicks go directly to the top 3 businesses shown on the Google Map Pack.

### Actionable Local SEO Checklist:
1. **NAP Consistency**: Ensure Name, Address, and Phone number match identically across all web directories.
2. **Geotagged Photo Uploads**: Post weekly photos tagged with location coordinates.
3. **Keyword-Rich Review Responses**: Encourage happy clients to mention specific services in their 5-star Google reviews.
4. **Primary Category Optimization**: Select the precise main category that matches high-volume search queries.
    `,
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
    tags: ["Local SEO", "Google Business Profile", "Google Maps", "Lead Gen"]
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "general",
    question: "What makes New Success Key Digital Agency different from other marketing agencies?",
    answer: "We are a full-funnel, ROI-obsessed digital growth agency led personally by founder Aftab Hussain. Unlike agencies that focus only on vanity likes or traffic, we focus on actual revenue, high-quality lead generation, brand authority, and transparent weekly reporting."
  },
  {
    id: "faq-2",
    category: "services",
    question: "Which digital marketing service should I choose for my business?",
    answer: "If you need immediate sales & leads, we recommend starting with Meta (Facebook/Instagram) Ads or Google PPC Search Ads. If you want sustainable long-term free traffic, Search Engine Optimization (SEO) and Local SEO are best. Contact us for a free strategy consultation!"
  },
  {
    id: "faq-3",
    category: "pricing",
    question: "Are there any hidden charges in your pricing plans?",
    answer: "No! All our package prices (Starter ₹2,999/mo, Business ₹7,999/mo, Website ₹7,999, etc.) are 100% transparent. Note that paid advertising budget (ad spend paid directly to Meta/Google) is separate from agency management fees unless specified."
  },
  {
    id: "faq-4",
    category: "process",
    question: "How long does it take to complete a website project?",
    answer: "Our Basic Website package takes 3-5 days, Business Website takes 5-7 days, and Premium or E-commerce Websites take 7-14 days depending on custom integrations and content approval."
  },
  {
    id: "faq-5",
    category: "support",
    question: "How do I contact Aftab Hussain or the support team?",
    answer: "You can reach us directly via Phone / WhatsApp at +91 9457113209 or Email us at nskda.help@gmail.com. We provide fast response times and 24/7 dedicated client assistance."
  },
  {
    id: "faq-6",
    category: "pricing",
    question: "Can I customize a package according to my specific budget?",
    answer: "Yes! While we offer standard packages, we frequently craft custom growth strategies tailored to your exact budget and requirements. Pricing may vary depending on project complexity."
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Growth Audit",
    desc: "We analyze your business goals, target audience, competitors, and current digital footprint to identify profit leaks."
  },
  {
    step: "02",
    title: "Custom Strategy Blueprint",
    desc: "Founder Aftab Hussain designs a tailored multi-channel strategy covering web, copy, ad funnels, and SEO roadmap."
  },
  {
    step: "03",
    title: "Creative & Tech Execution",
    desc: "Our design and media team crafts high-converting assets, clean web code, video edits, and setup ad campaigns."
  },
  {
    step: "04",
    title: "Launch & Daily Optimization",
    desc: "We launch ad funnels and monitor metrics daily, continuously split-testing ad creatives, keywords, and landing pages."
  },
  {
    step: "05",
    title: "Scaling & Transparent Reporting",
    desc: "We scale high-performing campaigns, lower lead acquisition costs, and deliver detailed transparent weekly reports."
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Founder-Led Personal Care",
    desc: "Aftab Hussain personally oversees your campaigns and strategic growth direction.",
    icon: "UserCheck"
  },
  {
    title: "ROI & Revenue Focused",
    desc: "We track leads, sales, phone calls, and revenue—not just superficial social likes.",
    icon: "Target"
  },
  {
    title: "Ultra-Fast Execution",
    desc: "Quick turnaround times for websites, graphics, video edits, and campaign launches.",
    icon: "Zap"
  },
  {
    title: "100% Transparent Reporting",
    desc: "No fluff, no jargon. Real-time access to ad dashboards, lead tracking sheets, and performance metrics.",
    icon: "PieChart"
  },
  {
    title: "All-in-One Digital Hub",
    desc: "From logo branding and website dev to Meta/Google ads and video editing under one roof.",
    icon: "Layers"
  },
  {
    title: "Direct WhatsApp Line",
    desc: "Instant direct line to your dedicated growth manager and technical support team.",
    icon: "MessageSquare"
  }
];

export const TECH_STACK = [
  { name: "Meta Ads", category: "Advertising", icon: "Megaphone" },
  { name: "Google Marketing", category: "PPC & Analytics", icon: "Search" },
  { name: "React & Vite", category: "Web Tech", icon: "Code2" },
  { name: "WordPress & WooCommerce", category: "CMS", icon: "Globe" },
  { name: "Figma", category: "UI/UX Design", icon: "Layout" },
  { name: "Adobe Premiere & AE", category: "Video Editing", icon: "Video" },
  { name: "Adobe Photoshop & Illustrator", category: "Design", icon: "PenTool" },
  { name: "Semrush & Ahrefs", category: "SEO Tools", icon: "TrendingUp" },
  { name: "WhatsApp Business API", category: "Automation", icon: "MessageCircle" }
];
