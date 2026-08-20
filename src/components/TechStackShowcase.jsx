import React from 'react';
import { TECH_DOMAINS } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';

export const TechStackShowcase = ({ onOpenBooking }) => {
  return (
    <section id="stacks" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            Coverage
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            Any domain, strictly ₹10,000
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TECH_DOMAINS.map((domain, index) => (
            <div
              key={index}
              className="minimal-card p-6 rounded-2xl flex flex-col justify-between group"
            >
              <div>
                <h3 className="text-base font-semibold text-[#121212] mb-2 flex items-center justify-between">
                  <span>{domain.title}</span>
                  <span className="text-xs font-mono-code text-[#8e8e84]">₹10k</span>
                </h3>
                <p className="text-xs text-[#5a5a54] leading-relaxed mb-4">
                  {domain.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {domain.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-[#ecece6] text-[#5a5a54] border border-[#dcdcd4]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onOpenBooking(domain.title)}
                  className="text-xs font-medium text-[#121212] group-hover:underline inline-flex items-center gap-1"
                >
                  <span>Request in this stack</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
