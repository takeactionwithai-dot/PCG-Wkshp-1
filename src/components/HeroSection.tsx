import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PAYMENT_DETAILS } from '../data/roadmapData';
import { FlowerBurst } from './BrandMark';
import { Navbar } from './Navbar';

export const HeroSection: React.FC = () => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="bg-white text-[#090909] rounded-b-[40px] md:rounded-b-[64px] overflow-hidden relative"
    >
      <Navbar />

      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 pt-9 md:pt-12 pb-0 relative">
        {/* Headline Block */}
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="hidden sm:block absolute -left-4 lg:-left-10 top-6">
            <FlowerBurst className="w-10 h-10 md:w-12 md:h-12" />
          </div>
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-neutral-500 mb-3">
            The NEESOWAH AI Product Director Roadmap
          </p>
          <h1
            className="font-bold tracking-tight text-[#090909] leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)' }}
          >
            Your idea deserves more than just staying in your head.
          </h1>
        </div>

        {/* 3-Column Lower Hero Grid */}
        <div className="mt-8 md:mt-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Column: Introduction + Primary Value Proposition */}
          <div className="lg:col-span-4 pb-4 lg:pb-16 text-center lg:text-left order-2 lg:order-1">
            <p className="text-[15px] md:text-base text-neutral-600 leading-relaxed max-w-sm mx-auto lg:mx-0">
              Learn a new way to combine branding, creative direction, product
              design and AI software development to turn your ideas into digital
              products.
            </p>
            <p className="mt-3 text-[15px] md:text-base font-semibold text-[#090909] leading-relaxed max-w-sm mx-auto lg:mx-0">
              You bring the vision. I&apos;ll teach you how to direct AI to help
              bring it to life.
            </p>
            <div className="mt-5 flex items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('curriculum')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#090909] border border-neutral-300 rounded-full hover:border-[#090909] hover:bg-neutral-50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090909]"
              >
                <span>See What You&apos;ll Learn</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Column: Founder Portrait + Hero Action Cluster */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] rounded-t-[32px] overflow-hidden border border-b-0 border-black/10 shadow-xl bg-neutral-900">
              {!portraitFailed ? (
                <img
                  src="/assets/aistudio/IMG-20260313-WA0055_3c87118b.jpg"
                  alt="Alex Elis Sowah Odoi, founder of NEESOWAH, seated in a tailored pinstripe suit"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top select-none"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-b from-[#161616] via-[#101010] to-[#080808] flex flex-col items-center justify-center p-8 pb-24 text-center text-white">
                  <FlowerBurst className="w-12 h-12 mb-4" />
                  <p className="text-xs font-medium tracking-wide text-[#F5D01E]">
                    1-on-1 Live Mentorship
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight">
                    Alex Elis Sowah Odoi
                  </p>
                  <p className="mt-2 text-sm text-neutral-400 max-w-[240px] leading-relaxed">
                    Creative Direction · Product Design · AI Development
                  </p>
                </div>
              )}

              {/* Bottom gradient scrim for button legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />

              {/* Action Cluster */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1.5 bg-white/95 backdrop-blur-md rounded-full border border-black/10 shadow-lg">
                <a
                  href={PAYMENT_DETAILS.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#090909] bg-[#F5D01E] rounded-full hover:bg-[#ffe047] transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090909]"
                >
                  Start Your Journey
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('investment')}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#111111] rounded-full hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E]"
                >
                  GH₵500 Plan
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Format & Direct Guidance Anchor */}
          <div className="lg:col-span-3 pb-10 lg:pb-16 flex flex-col items-center lg:items-end text-center lg:text-right order-3">
            <p className="text-xs font-semibold text-neutral-500">
              Guided 1-on-1 by
            </p>
            <p className="mt-1 text-base font-bold text-[#090909]">
              Alex Elis Sowah Odoi
            </p>
            <div className="mt-4 pt-4 border-t border-neutral-200 w-full max-w-[210px] lg:ml-auto">
              <p className="font-bold text-2xl md:text-3xl tracking-tight text-[#090909] tabular-nums">
                7 Days
              </p>
              <p className="text-sm font-medium text-neutral-600">
                1 Hr / Day Live Training
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                + 3 Weeks WhatsApp Support
              </p>
              <p className="mt-2 pt-2 border-t border-neutral-200 text-xs font-medium text-neutral-600">
                Prerequisite: ChatGPT Plus (GH₵270)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
