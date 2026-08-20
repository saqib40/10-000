import React from 'react';
import { SYNDICATE_MEMBERS } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';

export const SyndicateProfiles = () => {
  return (
    <section id="ff01" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            FF01
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            Graduated alumni behind the code
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SYNDICATE_MEMBERS.map((member, index) => (
            <div
              key={index}
              className="minimal-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <h3 className="text-base font-semibold text-[#121212]">
                    {member.name}
                  </h3>
                  <span className="text-[11px] font-mono-code text-[#8e8e84]">
                    0{index + 1}
                  </span>
                </div>

                <div className="text-xs font-mono-code text-[#5a5a54] mb-3">
                  {member.role}
                </div>

                <p className="text-xs text-[#121212] leading-relaxed mb-6">
                  "{member.about}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#ecece6] flex items-center justify-between">
                <span className="text-[11px] font-mono-code text-[#8e8e84]">
                  Portfolio / Code
                </span>
                {member.link ? (
                  <a
                    href={member.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#121212] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{member.workLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-xs font-mono-code text-[#8e8e84] cursor-default">
                    {member.workLabel}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
