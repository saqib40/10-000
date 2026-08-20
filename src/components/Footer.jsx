import React from 'react';

export const Footer = ({ onOpenBooking }) => {
  return (
    <footer className="pt-10 pb-28 sm:pb-12 bg-[#f5f5f1] border-t border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-[#5a5a54]">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#121212]"></span>
          <span className="font-medium text-[#121212]">FF01</span>
          <span>•</span>
          <span className="font-mono-code">₹10,000 Flat</span>
        </div>

        {/* Navigation Links with wrap */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2.5 text-center">
          <a href="#philosophy" className="hover:text-[#121212] transition-colors cursor-pointer">Philosophy</a>
          <a href="#calculator" className="hover:text-[#121212] transition-colors cursor-pointer">Economics</a>
          <a href="#stacks" className="hover:text-[#121212] transition-colors cursor-pointer">Scope</a>
          <a href="#ff01" className="hover:text-[#121212] transition-colors cursor-pointer">FF01</a>
          <a href="#package" className="hover:text-[#121212] transition-colors cursor-pointer">Package</a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hover:text-[#121212] transition-colors cursor-pointer bg-transparent p-0 border-0 text-xs text-[#5a5a54] font-normal"
          >
            Contact
          </button>
        </div>

      </div>
    </footer>
  );
};
