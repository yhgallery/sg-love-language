import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SingaporeDioramaSvg } from './svg/SingaporeDioramaSvg';
import { GALLERY_INFO } from '../data/quizData';
import { VisitorFooter } from './VisitorFooter';

interface LandingScreenProps {
  onStartQuiz: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStartQuiz }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8">
        {/* Desktop 2-column broadsheet showcase / Mobile-first vertical stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Focal Visual Diorama (Order 1 on mobile above headline or right after lockup, Order 2 on desktop right) */}
          <div className="lg:col-span-7 lg:order-2">
            <div className="max-w-xl mx-auto lg:max-w-none">
              <SingaporeDioramaSvg />
            </div>
          </div>

          {/* Editorial Copy & Stamp CTA (Order 2 on mobile, Order 1 on desktop left) */}
          <div className="lg:col-span-5 lg:order-1 text-center lg:text-left">
            <p className="font-mono text-xs tracking-widest uppercase text-[#B84A39] font-medium mb-3">
              Reopening Edition · 8 Questions
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#231F1A] leading-[1.12] text-balance">
              What’s Your Singapore Love Language?
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-[17px] text-[#4A4238] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Every day, this city shows up for you—cooling your walk, moving you across the island, saving space for
              you to breathe. How do you love it back?
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="stamp-btn w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl bg-[#B84A39] hover:bg-[#A33F30] text-[#FCF9F2] font-semibold text-base inline-flex items-center justify-center gap-2.5 border border-[#231F1A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F2E7] whitespace-nowrap"
              >
                <span>Start the Quiz</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Compact Visitor Info Strip (Clean unboxed metadata with typographic separators) */}
            <div className="mt-6 pt-4 border-t border-[#DED3BE] flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-[#5C5347]">
              <span className="font-semibold text-[#1F5E5B]">{GALLERY_INFO.admission}</span>
              <span aria-hidden="true">·</span>
              <span>Mon–Sat, 9am–5pm</span>
              <span aria-hidden="true">·</span>
              <span>Closed Sun &amp; PH</span>
            </div>
          </div>
        </div>
      </main>

      <VisitorFooter />
    </motion.div>
  );
};
