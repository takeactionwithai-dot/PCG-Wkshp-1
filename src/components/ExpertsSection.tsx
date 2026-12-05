import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PAYMENT_DETAILS, PROGRAMME_STRUCTURE } from '../data/roadmapData';

export const ExpertsSection: React.FC = () => {
  return (
    <section id="investment" className="py-10 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1120px] mx-auto relative bg-[#121212] border border-white/10 rounded-[36px] md:rounded-[44px] p-6 sm:p-10 md:p-12 overflow-hidden">
        {/* Subtle warm right ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none top-16 -right-16 absolute w-[320px] h-[320px] rounded-full bg-[#F5D01E]/15 blur-[110px]"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Programme Structure */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white flex flex-wrap items-center gap-2.5">
                <span>Programme</span>
                <span className="bg-[#F5D01E] text-[#090909] px-3 py-0.5 rounded-lg inline-block">
                  Structure
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-md">
                Personalised, live one-on-one guidance designed around your
                vision—followed by three weeks of direct WhatsApp support.
              </p>
            </div>

            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {PROGRAMME_STRUCTURE.map((item) => (
                <div
                  key={item.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-xs sm:text-sm font-medium text-neutral-400">
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-[15px] font-semibold text-white sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Investment & Direct Paystack Checkout Card */}
          <div className="lg:col-span-6 bg-white text-[#090909] rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-neutral-500">
                    Training Fee
                  </p>
                  <p
                    className="mt-1 text-4xl sm:text-5xl font-bold tracking-tight text-[#090909] tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {PAYMENT_DETAILS.amount}
                  </p>
                </div>
                <span className="text-sm font-semibold text-neutral-700">
                  {PAYMENT_DETAILS.paymentTerm}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-base font-bold text-[#090909]">
                  What Your Enrollment Includes
                </h3>

                <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#090909] shrink-0 mt-0.5" />
                    <span>7 days of live one-on-one guided training</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#090909] shrink-0 mt-0.5" />
                    <span>
                      1 hour daily session (+ up to 30 mins optional extension)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#090909] shrink-0 mt-0.5" />
                    <span>
                      3 additional weeks of direct WhatsApp support after the
                      programme
                    </span>
                  </li>
                </ul>

                <dl className="mt-6 pt-4 border-t border-neutral-200 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-neutral-600 font-medium">
                      Required prerequisite
                    </dt>
                    <dd className="font-semibold text-[#090909] text-right">
                      {PAYMENT_DETAILS.prerequisiteLabel} ·{' '}
                      <span className="tabular-nums">
                        {PAYMENT_DETAILS.prerequisiteCost}
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={PAYMENT_DETAILS.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm sm:text-base font-bold text-[#090909] bg-[#F5D01E] hover:bg-[#ffe047] rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090909]"
              >
                <span>Pay Now — {PAYMENT_DETAILS.amount}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="text-xs text-center text-neutral-500 leading-relaxed">
                Complete your {PAYMENT_DETAILS.amount} programme payment securely
                on our Paystack checkout page. You pay for ChatGPT Plus (GH₵270)
                directly on your own account to take the training.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
