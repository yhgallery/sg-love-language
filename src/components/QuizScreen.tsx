import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check } from 'lucide-react';
import { LoveLanguageId, QUIZ_QUESTIONS } from '../data/quizData';

interface QuizScreenProps {
  answers: (LoveLanguageId | null)[];
  currentIndex: number;
  onSelectAnswer: (questionIndex: number, language: LoveLanguageId) => void;
  onPrevious: () => void;
  onBackToStart: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  answers,
  currentIndex,
  onSelectAnswer,
  onPrevious,
  onBackToStart,
}) => {
  const [direction, setDirection] = useState<1 | -1>(1);
  const [pendingChoice, setPendingChoice] = useState<LoveLanguageId | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedForCurrent = pendingChoice ?? answers[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;

  useEffect(() => {
    setPendingChoice(null);
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, [currentIndex]);

  const handleOptionClick = (language: LoveLanguageId) => {
    if (advanceTimerRef.current !== null) {
      return;
    }
    setDirection(1);
    setPendingChoice(language);
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      onSelectAnswer(currentIndex, language);
    }, 180);
  };

  const handlePreviousClick = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (currentIndex === 0) {
      onBackToStart();
      return;
    }
    setDirection(-1);
    onPrevious();
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8 pb-14">
      {/* Vintage Transit-Ticket Progress Indicator */}
      <div
        className="relative bg-[#FCF9F2] border border-[#231F1A] rounded-xl px-4 sm:px-6 py-3.5 mb-6 shadow-[0_3px_0_#D9CDB8]"
        aria-label={`Question ${currentIndex + 1} of ${totalQuestions}`}
      >
        {/* Subtle left & right transit-ticket notches */}
        <span
          className="hidden sm:block absolute -left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#F7F2E7] border-r border-[#231F1A]"
          aria-hidden="true"
        />
        <span
          className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#F7F2E7] border-l border-[#231F1A]"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#1F5E5B] font-medium whitespace-nowrap">
              Island Transit Pass
            </span>
            <span className="text-[#C8BCA8]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-xs font-medium text-[#5C5347] tabular-nums whitespace-nowrap">
              Stop {currentIndex + 1}
            </span>
          </div>

          <div className="font-mono text-sm font-semibold text-[#231F1A] tabular-nums whitespace-nowrap shrink-0">
            {currentIndex + 1} / {totalQuestions}
          </div>
        </div>

        {/* Transit Line Stops Track */}
        <div className="mt-3 relative flex items-center justify-between" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={totalQuestions}>
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#E3D9C6]" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#1F5E5B] transition-transform duration-200 origin-left"
            style={{
              width: '100%',
              transform: `scaleX(${currentIndex / (totalQuestions - 1)})`,
            }}
          />
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isPast = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            return (
              <span
                key={q.id}
                className={`relative z-10 w-3 h-3 rounded-full border transition-colors ${
                  isCurrent
                    ? 'bg-[#B84A39] border-[#231F1A] scale-125'
                    : isPast
                    ? 'bg-[#1F5E5B] border-[#231F1A]'
                    : 'bg-[#FCF9F2] border-[#B9AE9A]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Layered Card-Stock Question Plate */}
      <div className="relative overflow-hidden py-1">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={question.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="card-stock border border-[#231F1A] rounded-2xl p-5 sm:p-8 shadow-[4px_4px_0_#D9CDB8]"
          >
            <div className="border-b border-[#E4DAC7] pb-5 mb-6">
              <p className="font-mono text-xs tracking-widest uppercase text-[#B84A39] font-medium mb-2 tabular-nums">
                Question 0{question.id}
              </p>
              <h2 className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#231F1A] leading-snug text-balance">
                {question.prompt}
              </h2>
            </div>

            <div className="space-y-3.5" role="radiogroup" aria-label={question.prompt}>
              {question.options.map((opt) => {
                const isSelected = selectedForCurrent === opt.language;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleOptionClick(opt.language)}
                    className={`choice-plate w-full min-h-[60px] text-left rounded-xl border p-4 sm:p-4.5 flex items-center gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF9F2] ${
                      isSelected
                        ? 'bg-[#E9F1EF] border-[#1F5E5B] text-[#143D3B]'
                        : 'bg-[#FCF9F2] border-[#231F1A]/80 hover:border-[#231F1A] hover:bg-[#F9F3E6] text-[#231F1A]'
                    }`}
                  >
                    {/* Letterpress Choice Plate Badge */}
                    <span
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border font-mono text-sm font-semibold flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#1F5E5B] text-[#FCF9F2] border-[#1F5E5B]'
                          : 'bg-[#F3EBD8] text-[#231F1A] border-[#231F1A]/70'
                      }`}
                    >
                      {isSelected ? <Check className="w-4 h-4" aria-hidden="true" /> : opt.letter}
                    </span>

                    <span className="text-[15px] sm:text-base font-medium leading-snug flex-1">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Subtle Previous Question Link */}
      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePreviousClick}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-2 text-sm font-medium text-[#5C5347] hover:text-[#231F1A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{currentIndex === 0 ? 'Back to Intro' : 'Previous Question'}</span>
        </button>

        <span className="text-xs text-[#6E6456] font-mono tabular-nums">
          Tap a card to continue
        </span>
      </div>
    </main>
  );
};
