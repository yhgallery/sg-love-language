import React, { useState, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { GalleryCrestLogo } from './components/svg/GalleryCrestLogo';
import { LandingScreen } from './components/LandingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { LoveLanguageId, QUIZ_QUESTIONS, calculateQuizResult } from './data/quizData';

type ScreenState = 'landing' | 'quiz' | 'result';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('landing');
  const [answers, setAnswers] = useState<(LoveLanguageId | null)[]>(
    () => Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleStartQuiz = () => {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setCurrentIndex(0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionIndex: number, language: LoveLanguageId) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = language;
      return next;
    });

    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(questionIndex + 1);
    } else {
      setScreen('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousQuestion = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleBackToStart = () => {
    setScreen('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { winner } = useMemo(() => calculateQuizResult(answers), [answers]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen paper-canvas text-[#231F1A] flex flex-col">
        {/* Clean Vintage Header Lockup */}
        <header className="w-full border-b border-[#DDD2BE]/80 bg-[#F7F2E7]/90 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackToStart}
              className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] rounded-lg"
              aria-label="Singapore City Gallery — Return to start"
            >
              <GalleryCrestLogo compact={screen !== 'landing'} />
            </button>

            {screen !== 'landing' && (
              <button
                type="button"
                onClick={handleStartQuiz}
                className="min-h-[44px] px-3 text-xs sm:text-sm font-medium text-[#5C5347] hover:text-[#231F1A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] rounded-lg"
              >
                Restart
              </button>
            )}
          </div>
        </header>

        {/* Active Screen */}
        <div className="flex-1">
          {screen === 'landing' && <LandingScreen onStartQuiz={handleStartQuiz} />}

          {screen === 'quiz' && (
            <QuizScreen
              answers={answers}
              currentIndex={currentIndex}
              onSelectAnswer={handleSelectAnswer}
              onPrevious={handlePreviousQuestion}
              onBackToStart={handleBackToStart}
            />
          )}

          {screen === 'result' && <ResultScreen winner={winner} onRetake={handleStartQuiz} />}
        </div>
      </div>
    </MotionConfig>
  );
}
