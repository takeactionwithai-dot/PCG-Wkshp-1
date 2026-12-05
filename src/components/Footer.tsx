import React from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { PAYMENT_DETAILS } from '../data/roadmapData';
import { BrandLogo } from './BrandMark';

export const Footer: React.FC = () => {
  return (
    <footer>
      {/* Vibrant Yellow Curved Footer */}
      <div className="bg-[#F5D01E] text-[#090909] rounded-t-[40px] md:rounded-t-[64px] px-4 sm:px-6 lg:px-8 pt-14 md:pt-16 pb-12">
        <div className="max-w-[1120px] mx-auto">
          {/* Top Brand + Mission Statement */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-black/15">
            <a
              href="#home"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090909] rounded-sm"
              aria-label="Back to top"
            >
              <BrandLogo variant="dark" className="scale-110 origin-left" />
            </a>

            <p className="text-sm sm:text-[15px] font-medium text-[#171717] max-w-md leading-relaxed">
              The NEESOWAH AI Product Director Roadmap — combining branding,
              creative direction, product design, and AI software development.
            </p>
          </div>

          {/* 4-Column Footer Navigation */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            {/* Roadmap */}
            <div>
              <h3 className="font-bold text-[#090909] mb-3.5">Roadmap</h3>
              <ul className="space-y-2 text-[#1F1F1F]">
                <li>
                  <a href="#audience" className="hover:underline">
                    Who It&apos;s For
                  </a>
                </li>
                <li>
                  <a href="#tools" className="hover:underline">
                    The Three Tools
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:underline">
                    What You&apos;ll Learn
                  </a>
                </li>
                <li>
                  <a href="#investment" className="hover:underline">
                    Programme Structure
                  </a>
                </li>
              </ul>
            </div>

            {/* Support & FAQ */}
            <div>
              <h3 className="font-bold text-[#090909] mb-3.5">Support</h3>
              <ul className="space-y-2 text-[#1F1F1F]">
                <li>
                  <a href="#faq" className="hover:underline">
                    Frequently Asked Questions
                  </a>
                </li>
                <li>
                  <a
                    href={PAYMENT_DETAILS.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline font-medium"
                  >
                    <span>Pay Now &amp; Enroll</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/233${PAYMENT_DETAILS.contactNumber.replace(/^0/, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>3-Week WhatsApp Support</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Enrollment & Prerequisite */}
            <div>
              <h3 className="font-bold text-[#090909] mb-3.5">
                Enrollment &amp; Prerequisite
              </h3>
              <ul className="space-y-2 text-[#1F1F1F]">
                <li className="font-bold tabular-nums">
                  {PAYMENT_DETAILS.amount} · {PAYMENT_DETAILS.paymentTerm}
                </li>
                <li>
                  <a
                    href={PAYMENT_DETAILS.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline font-semibold"
                  >
                    <span>Complete Payment Online</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
                <li className="text-xs pt-1 leading-relaxed">
                  Prerequisite: ChatGPT Plus (GH₵270 on your own account)
                </li>
              </ul>
            </div>

            {/* Direct Guidance */}
            <div>
              <h3 className="font-bold text-[#090909] mb-3.5">
                Contact &amp; Guidance
              </h3>
              <div className="space-y-2 text-[#1F1F1F]">
                <a
                  href={`tel:${PAYMENT_DETAILS.contactNumber}`}
                  className="inline-flex items-center gap-1.5 font-medium hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{PAYMENT_DETAILS.contactNumber}</span>
                </a>
                <p className="text-xs sm:text-sm text-[#262626] leading-relaxed">
                  One-on-one guidance during the programme and three additional
                  weeks of WhatsApp support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Copyright Bar */}
      <div className="bg-[#090909] py-4 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs text-neutral-400">
          © 2026 NEESOWAH. All rights reserved. The AI Product Director
          Roadmap.
        </p>
      </div>
    </footer>
  );
};
