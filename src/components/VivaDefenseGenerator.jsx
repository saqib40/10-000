import React, { useState } from 'react';
import { VIVA_CHEAT_SHEET } from '../data/mockData';

export const VivaDefenseGenerator = () => {
  const [selected, setSelected] = useState(0);

  return (
    <section id="defense" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            Defense
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            Examiner deflections included
          </h2>
        </div>

        <div className="space-y-3">
          {VIVA_CHEAT_SHEET.map((item, index) => {
            const isOpen = index === selected;
            return (
              <div
                key={index}
                onClick={() => setSelected(index)}
                className={`minimal-card p-5 rounded-2xl cursor-pointer transition-all ${
                  isOpen ? 'border-[#121212] shadow-sm' : ''
                }`}
              >
                <div className="flex justify-between items-center text-sm font-semibold text-[#121212]">
                  <span>"{item.q}"</span>
                  <span className="text-xs font-mono-code text-[#8e8e84]">
                    {isOpen ? '—' : '+'}
                  </span>
                </div>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-[#ecece6] space-y-3 text-xs">
                    <div>
                      <div className="font-mono-code text-[#5a5a54] mb-1 font-semibold">
                        What you recite:
                      </div>
                      <p className="text-[#121212] font-mono-code bg-[#f5f5f1] p-3 rounded-lg border border-[#dcdcd4]">
                        "{item.deflection}"
                      </p>
                    </div>

                    <div className="text-[#5a5a54] italic">
                      Reality: {item.reality}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
