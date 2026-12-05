import React from 'react';
import { Check } from 'lucide-react';
import { PROGRAMME_METRICS, TARGET_AUDIENCE } from '../data/roadmapData';
import { SparkleMark } from './BrandMark';

export const StatsAndAbout: React.FC = () => {
  return (
    <>
      {/* Programme Highlights Bar */}
      <section className="pt-10 md:pt-14 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1120px] mx-auto">
          <div className="bg-[#151515] border border-white/10 rounded-[28px] px-6 sm:px-10 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {PROGRAMME_METRICS.map((metric) => (
                <div key={metric.label} className="flex flex-col items-center">
                  <span
                    className="text-2xl sm:text-4xl font-bold tracking-tight text-white tabular-nums"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {metric.value}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-sm text-neutral-400 font-medium">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm sm:text-base text-neutral-300 max-w-xl mx-auto leading-relaxed">
            One-on-one live guided training built to take your idea from concept
            to working digital product in seven focused days.
          </p>
        </div>
      </section>

      {/* Who Is This Programme For? */}
      <section
        id="audience"
        className="relative py-14 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none top-10 left-1/4 w-[420px] h-[420px] rounded-full bg-[#F5D01E]/10 blur-[130px] absolute"
        />

        <div className="max-w-[1120px] mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Heading + Target Audience List */}
            <div className="lg:col-span-6 space-y-7">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white leading-[1.12] text-balance">
                  Who is this programme for?
                </h2>
                <div className="mt-3 flex items-center gap-3">
                  <SparkleMark className="w-6 h-6" />
                  <span className="text-xs font-medium tracking-wide text-neutral-400">
                    No prior coding or design background required
                  </span>
                </div>
              </div>

              <ul className="space-y-3 bg-[#131313] border border-white/10 rounded-3xl p-6">
                {TARGET_AUDIENCE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#F5D01E] text-[#090909] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Philosophy Narrative + Prerequisites Breakdown */}
            <div className="lg:col-span-6 space-y-6 lg:pt-2">
              <div className="space-y-4 text-[15px] sm:text-base text-neutral-300 leading-relaxed">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Direct AI instead of waiting for a full team.
                </h3>
                <p>
                  Great ideas stall when founders get stuck between scattered
                  sketches, disconnected prompts, and technical barriers. Knowing
                  how to steer AI with sharp creative taste changes everything.
                </p>
                <p className="text-neutral-200 font-medium">
                  During this one-on-one roadmap, you learn the exact sequence
                  of visual research, strategic direction, and live software
                  execution—turning your concept into a real application you
                  understand and own.
                </p>
              </div>

              {/* Clear Training Prerequisites Card */}
              <div className="bg-[#131313] border border-[#F5D01E]/40 rounded-3xl p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Required Training Prerequisite
                  </h3>
                  <span className="text-xs sm:text-sm font-bold text-[#F5D01E] tabular-nums">
                    GH₵270
                  </span>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  To take the training, you need an active{' '}
                  <strong className="text-white">
                    ChatGPT Plus subscription (the paid version)
                  </strong>{' '}
                  on your own account. This costs{' '}
                  <strong className="text-white tabular-nums">GH₵270</strong>{' '}
                  and is paid directly by you to OpenAI so you have full access
                  to the capabilities we direct throughout the 7 days.
                </p>
                <p className="text-xs text-neutral-400">
                  Separate from the GH₵500 programme training fee · Pinterest
                  and Google AI Studio require no extra paid plan to start.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
