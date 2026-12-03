import React from 'react';
import { PageRoute } from '../types';
import { NSKLogo } from '../components/NSKLogo';
import { Home } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (page: PageRoute) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-white px-4 text-center text-[#0B1324]">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <NSKLogo variant="full" size="lg" />
        </div>

        <div className="space-y-2">
          <span className="text-6xl font-extrabold text-metallic-accent font-mono-num">404</span>
          <h1 className="text-2xl font-extrabold text-[#0B1324]">Page Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-500">
            The page you are looking for does not exist or has been moved to a new route.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="cta-button-artistic flex-1 !py-3 !text-xs cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Go To Homepage</span>
          </button>

          <button
            onClick={() => onNavigate('services')}
            className="cta-button-secondary flex-1 !py-3 !text-xs cursor-pointer"
          >
            <span>Browse Services</span>
          </button>
        </div>
      </div>
    </div>
  );
};
