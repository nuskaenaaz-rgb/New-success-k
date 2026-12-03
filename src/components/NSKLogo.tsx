import React from 'react';

export const NSK_LOGO_SRC =
  '/assets/aistudio/Premium_NSK_circular_emblem___2_Dec_2026__8.34_pm_20261202_203454_0000_10140f7b.png';

interface NSKLogoProps {
  variant?: 'full' | 'monogram' | 'dark' | 'light' | 'favicon' | 'brand-icon';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const NSKLogo: React.FC<NSKLogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
}) => {
  const emblemSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  if (variant === 'favicon' || variant === 'monogram' || variant === 'brand-icon') {
    return (
      <div className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <img
          src={NSK_LOGO_SRC}
          alt="NEW SUCCESS KEY DIGITAL AGENCY Emblem"
          className={`${emblemSizes[size]} rounded-full object-contain shadow-sm ring-1 ring-slate-200/80 bg-white`}
        />
      </div>
    );
  }

  // 'dark' variant renders white/silver typography for dark navy surfaces (e.g., Footer)
  const isOnDarkSurface = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0">
        <img
          src={NSK_LOGO_SRC}
          alt="NEW SUCCESS KEY DIGITAL AGENCY"
          className={`${emblemSizes[size]} rounded-full object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
            isOnDarkSurface
              ? 'ring-1 ring-slate-400/40 shadow-lg shadow-black/30 bg-[#0B1324]'
              : 'ring-1 ring-slate-200 shadow-sm bg-white'
          }`}
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-[0.04em] leading-tight whitespace-nowrap ${
            size === 'lg' || size === 'xl'
              ? 'text-lg sm:text-xl'
              : 'text-base sm:text-lg'
          } ${isOnDarkSurface ? 'text-white' : 'text-[#0B1324]'}`}
        >
          NEW SUCCESS KEY
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase mt-1 whitespace-nowrap ${
            isOnDarkSurface ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Digital Agency
        </span>
      </div>
    </div>
  );
};
