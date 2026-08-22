import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/agencyData';
import { PageRoute } from '../types';
import { 
  Star, 
  Quote, 
  CheckCircle2, 
  MessageSquare, 
  X
} from 'lucide-react';

interface TestimonialsProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [reviewModal, setReviewModal] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-slate-900">
      
      {/* Header */}
      <section className="relative bg-slate-50 py-16 border-b border-slate-200 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold inline-block">
            Client Feedback
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Verified Reviews & <span className="bg-gradient-to-r from-violet-700 via-indigo-600 to-amber-600 bg-clip-text text-transparent">Client Testimonials</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Discover how Aftab Hussain and New Success Key Digital Agency transformed marketing performance for real estate, healthcare, fashion, and B2B clients.
          </p>
        </div>
      </section>

      {/* Testimonials List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((test) => (
            <div key={test.id} className="p-8 rounded-3xl bg-white border border-slate-200 space-y-6 shadow-sm hover:shadow-md transition-all relative">
              <Quote className="w-10 h-10 text-violet-100 absolute top-6 right-6" />

              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>

              <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed relative z-10">
                "{test.review}"
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 font-medium block">Service Executed</span>
                  <span className="font-bold text-violet-700">{test.serviceUsed}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-medium block">Outcome</span>
                  <span className="font-bold text-emerald-700">{test.resultsAchieved}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <img 
                  src={test.avatar} 
                  alt={test.clientName} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-300 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{test.clientName}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                  </h4>
                  <p className="text-xs text-slate-500">{test.clientTitle}, <strong className="text-slate-700">{test.companyName}</strong></p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Submit Review CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => setReviewModal(true)}
            className="px-8 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-300 transition-all inline-flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-violet-600" />
            <span>Are You An Existing Client? Leave A Review</span>
          </button>
        </div>
      </section>

      {/* Leave Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl relative text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Leave Client Feedback</h3>
              <button onClick={() => setReviewModal(false)} className="text-slate-500 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            {reviewSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900">Review Submitted!</h4>
                <p className="text-xs text-slate-600">Thank you for sharing your experience with New Success Key Digital Agency.</p>
              </div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  setReviewSubmitted(true);
                  setTimeout(() => setReviewModal(false), 2000);
                }} 
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Your Name</label>
                  <input required placeholder="Client Name" className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white" />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Company / Brand Name</label>
                  <input required placeholder="Your Business" className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white" />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">Your Experience & Results</label>
                  <textarea required rows={3} placeholder="Describe how your leads or website performance improved..." className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-white"></textarea>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold transition-all shadow-sm">
                  Submit Verified Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
