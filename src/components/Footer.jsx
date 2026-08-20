import React from 'react';

export const Footer = ({ onOpenBooking }) => {
  return (
    <footer className="py-12 bg-[#f5f5f1] border-t border-[#dcdcd4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5a5a54]">
        
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#121212]"></span>
          <span className="font-medium text-[#121212]">FF01</span>
          <span>•</span>
          <span className="font-mono-code">₹10,000 Flat</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#philosophy" className="hover:text-[#121212] transition-colors">Philosophy</a>
          <a href="#calculator" className="hover:text-[#121212] transition-colors">Economics</a>
          <a href="#stacks" className="hover:text-[#121212] transition-colors">Scope</a>
          <a href="#ff01" className="hover:text-[#121212] transition-colors">FF01</a>
          <a href="#package" className="hover:text-[#121212] transition-colors">Package</a>
          <button
            onClick={() => onOpenBooking()}
            className="hover:text-[#121212] transition-colors"
          >
            Contact
          </button>
        </div>

      </div>
    </footer>
  );
};
