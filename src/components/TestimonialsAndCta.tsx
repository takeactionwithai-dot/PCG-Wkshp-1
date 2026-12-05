import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, PAYMENT_DETAILS } from '../data/roadmapData';

export const TestimonialsAndCta: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Frequently Asked Questions */}
      <section id="faq" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-neutral-400 leading-relaxed">
                Everything you need to know—including tools and prerequisites—before
                starting your 7-day one-on-one roadmap.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors duration-150 ${
                      isOpen
                        ? 'bg-[#171717] border-[#F5D01E]/60'
                        : 'bg-[#121212] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E] rounded-2xl"
                    >
                      <span className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-white">
                        <span className="text-xs font-bold text-[#F5D01E] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#F5D01E]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-5 sm:px-6 pb-5 pt-0 pl-12 sm:pl-14 text-sm text-neutral-300 leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Call to Action */}
          <div className="lg:col-span-7">
            <h2
              className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight text-white leading-[1.1] text-balance max-w-xl"
            >
              Your ideas are worth exploring. Let&apos;s give one of them a
              chance.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-lg">
              One-on-one guidance during the programme and three additional
              weeks of WhatsApp support.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={PAYMENT_DETAILS.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#090909] bg-[#F5D01E] hover:bg-[#ffe047] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Start your journey with NEESOWAH</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/233${PAYMENT_DETAILS.contactNumber.replace(/^0/, '')}?text=${encodeURIComponent('Hello NEESOWAH, I would like to ask about the AI Product Director Roadmap.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#171717] border border-white/15 hover:border-[#F5D01E] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D01E]"
              >
                <MessageCircle className="w-4 h-4 text-[#F5D01E]" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Before You Begin Checklist */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#131313] border border-white/10 p-6 sm:p-8 space-y-5">
              <p className="text-xs font-semibold text-[#F5D01E]">
                Before You Begin Checklist
              </p>
              <div className="space-y-4 divide-y divide-white/10">
                <div className="pt-1 flex items-center justify-between gap-4 text-sm">
                  <span className="text-neutral-300">Programme Fee</span>
                  <span className="font-bold text-white tabular-nums">
                    GH₵500 (One-time)
                  </span>
                </div>
                <div className="pt-4 flex items-center justify-between gap-4 text-sm">
                  <span className="text-neutral-300">
                    ChatGPT Plus (Your Account)
                  </span>
                  <span className="font-bold text-[#F5D01E] tabular-nums">
                    GH₵270 Prerequisite
                  </span>
                </div>
                <div className="pt-4 flex items-center justify-between gap-4 text-sm">
                  <span className="text-neutral-300">
                    Pinterest &amp; Google AI Studio
                  </span>
                  <span className="font-semibold text-white">
                    Free Accounts Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
