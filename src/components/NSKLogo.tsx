import React from 'react';

interface NSKLogoProps {
  variant?: 'full' | 'monogram' | 'dark' | 'light' | 'favicon' | 'brand-icon';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const NSKLogo: React.FC<NSKLogoProps> = ({ 
  variant = 'full', 
  className = '',
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
    xl: 'h-16'
  };

  if (variant === 'favicon') {
    return (
      <svg viewBox="0 0 100 100" className={`w-8 h-8 ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="24" fill="url(#nsk-fav-grad)" />
        <path d="M25 75V25L45 50V75L25 75Z" fill="#38BDF8" />
        <path d="M75 25V75L55 50V25L75 25Z" fill="#818CF8" />
        <path d="M35 50L65 50L50 30L35 50Z" fill="#F59E0B" />
        <defs>
          <linearGradient id="nsk-fav-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0F172A" />
            <stop offset="1" stopColor="#1E293B" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (variant === 'monogram' || variant === 'brand-icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 120 120" className={`${sizeClasses[size]} w-auto aspect-square`} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Hexagonal Shield Outer */}
          <path 
            d="M60 5L108 30V85L60 115L12 85V30L60 5Z" 
            fill="url(#nsk-shield-bg)" 
            stroke="url(#nsk-shield-border)" 
            strokeWidth="3" 
          />
          {/* Inner Glowing Key Frame */}
          <path 
            d="M60 18L95 38V78L60 100L25 78V38L60 18Z" 
            fill="none" 
            stroke="url(#nsk-gold-grad)" 
            strokeWidth="1.5" 
            strokeDasharray="4 2"
            opacity="0.8" 
          />
          {/* Stylized NSK Monogram Interlocked Letters */}
          {/* N */}
          <path d="M32 78V42L50 68V42" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          {/* S */}
          <path d="M68 45C68 45 61 41 55 46C49 51 68 56 61 63C54 70 48 65 48 65" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round"/>
          {/* K */}
          <path d="M74 42V78M88 43L74 60L89 78" stroke="#818CF8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          
          {/* Crown Peak / Star */}
          <circle cx="60" cy="28" r="3" fill="#F59E0B" />

          <defs>
            <linearGradient id="nsk-shield-bg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#020617" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="nsk-shield-border" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#818CF8" />
            </linearGradient>
            <linearGradient id="nsk-gold-grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="1" stopColor="#FCD34D" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  // Full Brand Logo with Name
  const isLightMode = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Monogram Badge */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-amber-500 to-indigo-600 rounded-xl blur opacity-25 group-hover:opacity-60 transition duration-300"></div>
        <svg viewBox="0 0 120 120" className={`${sizeClasses[size]} w-auto aspect-square relative shadow-sm`} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M60 5L108 30V85L60 115L12 85V30L60 5Z" fill="#0f172a" stroke="url(#nsk-full-border)" strokeWidth="3" />
          <path d="M32 78V42L50 68V42" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M68 45C68 45 61 41 55 46C49 51 68 56 61 63C54 70 48 65 48 65" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round"/>
          <path d="M74 42V78M88 43L74 60L89 78" stroke="#818CF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="60" cy="25" r="3.5" fill="#F59E0B" />
          <defs>
            <linearGradient id="nsk-full-border" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#818CF8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 font-bold tracking-wider leading-tight">
          <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-slate-900 via-violet-800 to-indigo-900 bg-clip-text text-transparent drop-shadow-sm">
            NEW SUCCESS KEY
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-violet-700">
            Digital Agency
          </span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};
