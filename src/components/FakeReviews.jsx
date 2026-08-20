import React from 'react';
import { REVIEWS } from '../data/mockData';

export const FakeReviews = () => {
  return (
    <section className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            Dispatches
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            From previous batches
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {REVIEWS.map((rev, index) => (
            <div
              key={index}
              className="minimal-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <p className="text-xs text-[#121212] leading-relaxed mb-6 italic">
                "{rev.quote}"
              </p>

              <div className="pt-3 border-t border-[#ecece6] flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#121212]">{rev.author}</span>
                <span className="font-mono-code text-[#8e8e84]">{rev.college}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
