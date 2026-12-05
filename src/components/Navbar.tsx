import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PAYMENT_DETAILS } from '../data/roadmapData';
import { BrandLogo } from './BrandMark';

const NAV_LINKS = [
  { label: 'Roadmap', href: '#curriculum' },
  { label: 'Three Tools', href: '#tools' },
  { label: 'Structure', href: '#investment' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="pt-5 md:pt-7 px-4 sm:px-6 lg:px-8">
      <header
        className={`max-w-[1120px] mx-auto bg-[#0B0B0B] text-white px-5 sm:px-8 py-3.5 shadow-sm transition-all duration-150 ${
          mobileOpen ? 'rounded-2xl md:rounded-full' : 'rounded-full'
        }`}
      >
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E] rounded-sm shrink-0"
            aria-label="NEESOWAH home"
          >
            <BrandLogo variant="light" />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F5D01E] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action linking directly to Paystack */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PAYMENT_DETAILS.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs sm:text-sm font-semibold text-[#090909] bg-[#F5D01E] rounded-full hover:bg-[#ffe047] transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Start Your Journey
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:text-[#F5D01E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <nav
            className="md:hidden mt-3.5 pt-3 pb-2 border-t border-white/10 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-neutral-100 hover:text-[#F5D01E] hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PAYMENT_DETAILS.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full py-3 px-4 text-center text-sm font-semibold text-[#090909] bg-[#F5D01E] rounded-xl hover:bg-[#ffe047] transition-colors"
            >
              Start Your Journey
            </a>
          </nav>
        )}
      </header>
    </div>
  );
};
