import React, { useState, useEffect } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

export const Hero = ({ onOpenBooking }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 38, hours: 16, mins: 42 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, mins: 59 };
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="pt-16 pb-16 md:pt-24 md:pb-20 border-b border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Subtle pill tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#dcdcd4] bg-[#ffffff] text-xs font-mono-code text-[#5a5a54] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          <span>By engineering graduates • Flat ₹10,000 per group</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#121212] leading-[1.02] mb-6 font-normal">
          We will build your <br className="hidden sm:block" />
          <span className="italic">final year project.</span>
        </h1>

        {/* Subtext */}
        <p className="text-base sm:text-lg text-[#5a5a54] max-w-2xl leading-relaxed mb-8 font-normal">
          Any complexity, any tech stack. Complete source code, 70-page IEEE black-book report, presentation slides, and viva defense cheat-sheet for a flat ₹10,000.
        </p>

        {/* Action Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
          <button
            onClick={() => onOpenBooking()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#121212] text-white text-sm font-medium hover:bg-[#262626] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Outsource Project (₹10,000)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <a
            href="#calculator"
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-[#dcdcd4] bg-white hover:border-[#121212] text-[#121212] text-sm font-medium transition-all text-center"
          >
            Calculate Cost Per Student
          </a>
        </div>

        {/* Minimal Deadline Bar */}
        <div className="p-4 rounded-xl border border-[#dcdcd4] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#5a5a54]">
            <Clock className="w-4 h-4 text-[#121212]" />
            <span>Estimated time left before final submission deadlines:</span>
          </div>
          <div className="font-mono-code text-[#121212] font-semibold flex items-center gap-2">
            <span>{timeLeft.days} days</span>
            <span className="text-[#8e8e84]">•</span>
            <span>{timeLeft.hours} hrs</span>
            <span className="text-[#8e8e84]">•</span>
            <span>{timeLeft.mins} mins</span>
          </div>
        </div>

      </div>
    </section>
  );
};
