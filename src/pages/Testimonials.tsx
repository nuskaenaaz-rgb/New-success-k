import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/agencyData';
import { PageRoute } from '../types';
import { Star, Quote, CheckCircle2, MessageSquare, X } from 'lucide-react';

interface TestimonialsProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onNavigate, onOpenQuoteModal }) => {
  void onNavigate;
  void onOpenQuoteModal;
  const [reviewModal, setReviewModal] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20 space-y-16 bg-white text-[#0B1324]">
      {/* Header */}
      <section className="relative bg-[#F7F8FA] py-16 border-b border-slate-200/80 overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Client Feedback
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1324] tracking-tight">
            Verified Reviews &amp;{' '}
            <span className="text-metallic-accent">Client Testimonials</span>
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
            <div
              key={test.id}
              className="luxury-card p-8 space-y-6 relative"
            >
              <Quote className="w-9 h-9 text-slate-200 absolute top-6 right-6" />

              <div className="flex items-center gap-1 text-[#0B1324]">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#0B1324]" />
                ))}
              </div>

              <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed relative z-10">
                &ldquo;{test.review}&rdquo;
              </p>

              <div className="p-4 rounded-2xl bg-[#F7F8FA] border border-slate-200/90 flex items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">
                    Service Executed
                  </span>
                  <span className="font-bold text-[#0B1324]">{test.serviceUsed}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">
                    Outcome
                  </span>
                  <span className="font-bold text-emerald-700">{test.resultsAchieved}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <img
                  src={test.avatar}
                  alt={test.clientName}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-xs"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-[#0B1324] flex items-center gap-1.5">
                    <span>{test.clientName}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </h4>
                  <p className="text-xs text-slate-500">
                    {test.clientTitle},{' '}
                    <strong className="text-[#0B1324]">{test.companyName}</strong>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Review CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => setReviewModal(true)}
            className="cta-button-secondary !py-3.5 !px-8 !text-xs sm:!text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#0B1324]" />
            <span>Are You An Existing Client? Leave A Review</span>
          </button>
        </div>
      </section>

      {/* Leave Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1324]/60 backdrop-blur-md">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl relative text-[#0B1324]">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-extrabold text-[#0B1324]">Leave Client Feedback</h3>
              <button
                onClick={() => setReviewModal(false)}
                aria-label="Close review modal"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0B1324] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reviewSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-extrabold text-[#0B1324]">Review Submitted!</h4>
                <p className="text-xs text-slate-600">
                  Thank you for sharing your experience with New Success Key Digital Agency.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReviewSubmitted(true);
                  setTimeout(() => setReviewModal(false), 2000);
                }}
                className="space-y-3.5 text-xs"
              >
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">Your Name</label>
                  <input
                    required
                    placeholder="Client Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">
                    Company / Brand Name
                  </label>
                  <input
                    required
                    placeholder="Your Business"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">
                    Your Experience &amp; Results
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe how your leads or website performance improved..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-slate-200 text-[#0B1324] placeholder-slate-400 focus:outline-none focus:border-[#0B1324] focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="cta-button-artistic w-full !py-3 !text-xs cursor-pointer"
                >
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
