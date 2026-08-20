import React from 'react';
import { DELIVERABLES } from '../data/mockData';
import { Check, ArrowRight } from 'lucide-react';

export const PricingGuarantee = ({ onOpenBooking }) => {
  return (
    <section id="package" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            The Deliverable
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            Flat ₹10,000. Full package.
          </h2>
        </div>

        <div className="minimal-card p-6 sm:p-10 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Price Column */}
            <div className="md:col-span-5 space-y-4 md:border-r md:border-[#ecece6] md:pr-8">
              <div className="text-[11px] font-mono-code text-[#5a5a54] uppercase tracking-wider">
                Full Syndicate Package
              </div>
              <div className="font-mono-code text-5xl font-bold text-[#121212] tracking-tight">
                ₹10,000
              </div>
              <p className="text-xs text-[#5a5a54] leading-relaxed">
                One fixed invoice for the entire team. No hourly billing, no surprise revisions fees.
              </p>

              <button
                onClick={() => onOpenBooking()}
                className="w-full py-3.5 rounded-xl bg-[#121212] text-white text-xs font-medium hover:bg-[#262626] transition-all flex items-center justify-center gap-2"
              >
                <span>Book via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Inclusions List */}
            <div className="md:col-span-7 space-y-3">
              <div className="text-xs font-mono-code text-[#5a5a54] font-semibold mb-2">
                WHAT YOU RECEIVE:
              </div>

              {DELIVERABLES.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#121212]">
                  <div className="w-4 h-4 rounded-full bg-[#ecece6] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-[#121212]" />
                  </div>
                  <span className="leading-tight">{item}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
