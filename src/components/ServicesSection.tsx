import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CORE_TOOLS,
  CURRICULUM_MODULES,
  PAYMENT_DETAILS,
} from '../data/roadmapData';
import { FlowerBurst, SparkleMark } from './BrandMark';

export const ServicesSection: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState(
    CURRICULUM_MODULES[0].id
  );

  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === selectedModuleId) ||
    CURRICULUM_MODULES[0];

  const scrollToInvestment = () => {
    const el = document.getElementById('investment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* The Three Tools */}
      <section id="tools" className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white flex flex-wrap items-center gap-2.5">
                <span>The</span>
                <span className="bg-[#F5D01E] text-[#090909] px-3 py-0.5 rounded-lg inline-block">
                  Three Tools
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-xl">
                A focused three-tool workflow connecting visual taste, product
                strategy, and live software execution. Note: ChatGPT Plus
                (GH₵270) is a required paid prerequisite on your own account.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_TOOLS.map((tool) => (
              <article
                key={tool.id}
                className={`bg-[#131313] border rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  tool.prerequisiteNote
                    ? 'border-[#F5D01E]/60'
                    : 'border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#F5D01E] tabular-nums">
                      {tool.number}
                    </span>
                    <span
                      className={`font-medium ${
                        tool.prerequisiteNote
                          ? 'text-[#F5D01E]'
                          : 'text-neutral-400'
                      }`}
                    >
                      {tool.accessLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#F5D01E]">
                    {tool.role}
                  </p>
                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                    {tool.description}
                  </p>
                  {tool.prerequisiteNote && (
                    <p className="mt-3 pt-3 border-t border-white/10 text-xs font-medium text-neutral-200 leading-relaxed">
                      {tool.prerequisiteNote}
                    </p>
                  )}
                </div>

                <ul className="pt-4 border-t border-white/10 space-y-2">
                  {tool.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-center gap-2 text-xs text-neutral-300"
                    >
                      <Check className="w-3.5 h-3.5 text-[#F5D01E] shrink-0" />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Learn (8-Module Interactive Roadmap) */}
      <section id="curriculum" className="py-10 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] mx-auto relative bg-[#131313] border border-white/10 rounded-[36px] md:rounded-[44px] p-6 sm:p-10 md:p-12 overflow-hidden">
          {/* Warm top-right ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none -top-20 -right-20 absolute w-[360px] h-[360px] rounded-full bg-[#F5D01E]/18 blur-[120px]"
          />

          <div className="hidden sm:block absolute top-8 right-8 md:top-10 md:right-10">
            <FlowerBurst className="w-12 h-12 md:w-14 md:h-14" />
          </div>

          <div className="relative max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white flex flex-wrap items-center gap-2.5">
              <span>What</span>
              <span className="bg-[#F5D01E] text-[#090909] px-3 py-0.5 rounded-lg inline-block">
                You&apos;ll Learn
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
              Select any module below to explore how we take your idea from
              initial research to a working, tested digital product.
            </p>
          </div>

          {/* Interactive 8-Step Curriculum Grid */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch relative">
            {/* Left Column: 8 Interactive Modules */}
            <div
              className="lg:col-span-6 space-y-2.5"
              role="tablist"
              aria-label="Curriculum modules"
            >
              {CURRICULUM_MODULES.map((mod) => {
                const isActive = mod.id === activeModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedModuleId(mod.id)}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-left transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E] ${
                      isActive
                        ? 'bg-[#1F1F1F] border-[#F5D01E]/75 text-white'
                        : 'bg-[#0D0D0D] border-white/10 text-neutral-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold tabular-nums shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#F5D01E] text-[#090909]'
                            : 'bg-white text-[#090909]'
                        }`}
                      >
                        {mod.number}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold leading-snug">
                        {mod.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isActive
                          ? 'text-[#F5D01E] translate-x-0.5'
                          : 'text-neutral-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Middle & Right Column: Active Module Spotlight + Action Cards */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5">
              {/* Typographic Spotlight Card */}
              <div className="rounded-3xl bg-[#0B0B0B] border border-white/15 p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <span className="text-xs font-bold text-[#F5D01E] tabular-nums">
                      {activeModule.dayLabel} · Module 0{activeModule.number}
                    </span>
                    <span className="text-xs font-medium text-neutral-300">
                      Tool: {activeModule.toolUsed}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-bold text-white leading-snug">
                    {activeModule.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
                    {activeModule.focus}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                    <Check className="w-4 h-4 text-[#F5D01E] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Outcome:</strong>{' '}
                      {activeModule.outcome}
                    </span>
                  </div>
                  {activeModule.toolUsed === 'ChatGPT Plus' && (
                    <p className="text-xs text-neutral-400">
                      Uses your own ChatGPT Plus subscription (GH₵270 paid
                      prerequisite).
                    </p>
                  )}
                </div>
              </div>

              {/* Dual Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={scrollToInvestment}
                  className="group bg-[#222222] hover:bg-[#2A2A2A] border border-white/10 rounded-3xl p-5 flex items-center justify-between text-left transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E]"
                >
                  <span className="text-base font-bold text-white leading-tight">
                    Programme Structure
                  </span>
                  <span className="w-9 h-9 rounded-full bg-white text-[#090909] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform duration-150">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href={PAYMENT_DETAILS.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#F5D01E] hover:bg-[#ffe047] rounded-3xl p-5 flex items-center justify-between text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="text-base font-bold text-[#090909] leading-tight">
                    Start Your Journey
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#090909] text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform duration-150">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Strip */}
      <section className="py-10 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[920px] mx-auto border-y border-white/15 py-6">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-12 text-lg sm:text-2xl font-semibold tracking-tight text-white">
            <span>Vision</span>
            <SparkleMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span>Direction</span>
            <SparkleMark className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span>Execution</span>
          </div>
        </div>
      </section>
    </>
  );
};
