import React from 'react';
import { PageRoute } from '../types';
import { NSKLogo } from '../components/NSKLogo';
import { Home } from 'lucide-react';

interface NotFoundProps {
  onNavigate: (page: PageRoute) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-white px-4 text-center text-slate-900">
      <div className="max-w-md w-full space-y-6">
        <NSKLogo variant="light" size="xl" className="mx-auto" />

        <div className="space-y-2">
          <span className="text-6xl font-black bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">
            404
          </span>
          <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
          <p className="text-xs text-slate-500">
            The page you are looking for does not exist or has been moved to a new route.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="flex-1 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Go To Homepage</span>
          </button>

          <button
            onClick={() => onNavigate('services')}
            className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 hover:bg-slate-200 hover:text-slate-900"
          >
            <span>Browse Services</span>
          </button>
        </div>
      </div>
    </div>
  );
};
