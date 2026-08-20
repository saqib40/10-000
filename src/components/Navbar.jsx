import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Navbar = ({ onOpenBooking }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#f5f5f1]/90 backdrop-blur-md border-b border-[#dcdcd4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-2 h-2 rounded-full bg-black"></span>
          <span className="font-semibold tracking-tight text-sm text-[#121212]">
            The Syndicate
          </span>
          <span className="text-[11px] font-mono-code px-2 py-0.5 rounded border border-[#dcdcd4] text-[#5a5a54] bg-[#ecece6]">
            ₹10k Flat
          </span>
        </a>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs text-[#5a5a54]">
          <a href="#philosophy" className="hover:text-[#121212] transition-colors">Philosophy</a>
          <a href="#calculator" className="hover:text-[#121212] transition-colors">Economics</a>
          <a href="#stacks" className="hover:text-[#121212] transition-colors">Scope</a>
          <a href="#defense" className="hover:text-[#121212] transition-colors">Viva Defense</a>
          <a href="#package" className="hover:text-[#121212] transition-colors">Inclusions</a>
        </nav>

        {/* Action */}
        <div>
          <button
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#121212] text-white hover:bg-[#2a2a2a] transition-all"
          >
            <span>Commission Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </header>
  );
};
