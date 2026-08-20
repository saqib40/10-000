import React from 'react';
import { SUBTLE_PHILOSOPHIES } from '../data/mockData';

export const PhilosophicalManifesto = () => {
  return (
    <section id="philosophy" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            Rationale
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            Why you shouldn't do it yourself
          </h2>
        </div>

        {/* 3 Minimal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBTLE_PHILOSOPHIES.map((item, index) => (
            <div
              key={index}
              className="minimal-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono-code text-[#8e8e84] mb-3">
                  0{index + 1} — {item.author}
                </div>
                <p className="text-sm text-[#121212] leading-relaxed mb-4">
                  "{item.thought}"
                </p>
              </div>
              <div className="text-[11px] text-[#5a5a54] border-t border-[#ecece6] pt-3 font-medium">
                {item.context}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
