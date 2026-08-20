import React, { useState } from 'react';

export const ProjectCalculator = ({ onOpenBooking }) => {
  const [members, setMembers] = useState(4);

  const costPerHead = Math.round(10000 / members);
  const hoursSavedPerPerson = Math.round(380 / members);

  return (
    <section id="calculator" className="py-16 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#5a5a54] block mb-2">
            Economics
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#121212] font-normal">
            The group economics of ₹10,000
          </h2>
        </div>

        <div className="minimal-card p-6 sm:p-8 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Slider */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-[#121212]">Group Members:</span>
                <span className="font-mono-code text-base font-bold">{members} Students</span>
              </div>

              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={members}
                onChange={(e) => setMembers(Number(e.target.value))}
                className="w-full h-1.5 bg-[#ecece6] rounded-lg appearance-none cursor-pointer accent-[#121212]"
              />

              <div className="flex justify-between text-[11px] font-mono-code text-[#8e8e84]">
                <span>1 (Individual)</span>
                <span>3-4 (Standard)</span>
                <span>5 (Max)</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="md:col-span-6 md:border-l md:border-[#ecece6] md:pl-8 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-[#5a5a54]">Cost Per Person:</span>
                <span className="font-mono-code text-2xl sm:text-3xl font-bold text-[#121212]">
                  ₹{costPerHead.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-baseline text-xs text-[#5a5a54]">
                <span>Labor hours saved:</span>
                <span className="font-mono-code text-[#121212] font-semibold">~{hoursSavedPerPerson} hrs / person</span>
              </div>

              <div className="flex justify-between items-baseline text-xs text-[#5a5a54]">
                <span>Total flat price:</span>
                <span className="font-mono-code text-[#121212] font-semibold">₹10,000 (all inclusive)</span>
              </div>

              <button
                onClick={() => onOpenBooking()}
                className="w-full mt-2 py-2.5 rounded-lg bg-[#121212] text-white text-xs font-medium hover:bg-[#262626] transition-all"
              >
                Claim This Rate
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
