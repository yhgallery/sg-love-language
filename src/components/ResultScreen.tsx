import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Share2, Download, MapPin, RotateCcw, Check, Sparkles } from 'lucide-react';
import {
  GALLERY_INFO,
  LOVE_LANGUAGE_ORDER,
  LoveLanguageId,
  RESULT_PROFILES,
  getPairComparison,
} from '../data/quizData';
import { LoveLanguageStampSvg } from './svg/LoveLanguageStamps';
import { downloadResultCardPng } from '../utils/renderResultCardPng';
import { VisitorFooter } from './VisitorFooter';

interface ResultScreenProps {
  winner: LoveLanguageId;
  onRetake: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ winner, onRetake }) => {
  const profile = RESULT_PROFILES[winner];

  // Default friend selection to another Love Language so trade-offs are immediately illustrative
  const defaultFriend =
    LOVE_LANGUAGE_ORDER.find((lang) => lang !== winner) ?? LoveLanguageId.QualityTime;
  const [friendLanguage, setFriendLanguage] = useState<LoveLanguageId>(defaultFriend);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const comparison = getPairComparison(winner, friendLanguage);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleShareWithKakis = async () => {
    const resultTitle = `${profile.language} — ${profile.archetype}`;
    const shareText = `My Singapore Love Language is ${resultTitle}! One small island, 5 ways to love it back. What’s yours? Discover yours & visit the revamped Singapore City Gallery: ${GALLERY_INFO.campaignUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'What’s Your Singapore Love Language?',
          text: shareText,
          url: GALLERY_INFO.campaignUrl,
        });
        return;
      } catch (err) {
        // If user cancelled native share sheet, don't overwrite clipboard unexpectedly
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Copied to clipboard!');
    } catch {
      // Fallback copy via temporary textarea
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Copied to clipboard!');
    }
  };

  const handleDownloadCard = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      await downloadResultCardPng(profile);
      showToast('Result card saved!');
    } catch {
      showToast('Unable to save image in this browser. Try taking a screenshot!');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#231F1A] text-[#FCF9F2] text-sm font-medium shadow-lg flex items-center gap-2 border border-[#D9A441]/50 whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#D9A441] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-3 sm:pt-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Ornate Vintage Singapore Postal Specimen Result Card */}
          <div className="lg:col-span-6">
            <article
              className="stamp-perforated rounded-2xl p-3 sm:p-4 max-w-xl mx-auto"
              aria-label="Your Singapore Love Language Result Card"
            >
              {/* Inner Engraved Frame */}
              <div
                className="rounded-xl border-2 overflow-hidden bg-[#FCF9F2]"
                style={{ borderColor: profile.accentHex }}
              >
                {/* Specimen Header Band */}
                <div
                  className="px-4 py-3 border-b border-[#231F1A] text-center"
                  style={{ backgroundColor: profile.accentBgHex }}
                >
                  <p className="font-mono text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#231F1A]">
                    Singapore City Gallery — Official Love Language Specimen
                  </p>
                  <p
                    className="font-mono text-[11px] tracking-wider mt-0.5 font-medium"
                    style={{ color: profile.accentHex }}
                  >
                    {profile.specimenCode}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-7">
                  {/* Archetype Stamp Emblem */}
                  <div className="flex justify-center">
                    <LoveLanguageStampSvg
                      language={profile.id}
                      className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-[0_3px_0_rgba(35,31,26,0.12)]"
                    />
                  </div>

                  {/* Love Language Title & Archetype Subtitle */}
                  <div className="text-center mt-4 pb-5 border-b border-[#E3D9C6]">
                    <p
                      className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-widest"
                      style={{ color: profile.accentHex }}
                    >
                      {profile.language}
                    </p>
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#231F1A] mt-1 leading-tight text-balance">
                      {profile.archetype}
                    </h1>
                  </div>

                  {/* Vibe & Impact Prose */}
                  <div className="mt-5 space-y-4 text-left">
                    <div>
                      <h2
                        className="font-mono text-xs uppercase tracking-widest font-semibold mb-1.5"
                        style={{ color: profile.accentHex }}
                      >
                        Your Vibe
                      </h2>
                      <p className="text-[15px] sm:text-base text-[#2D2822] leading-relaxed">
                        {profile.vibe}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ECE4D3]">
                      <h2
                        className="font-mono text-xs uppercase tracking-widest font-semibold mb-1.5"
                        style={{ color: profile.accentHex }}
                      >
                        Your Impact
                      </h2>
                      <p className="text-[15px] sm:text-base text-[#2D2822] leading-relaxed">
                        {profile.impact}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer Watermark */}
                <div className="bg-[#231F1A] px-4 py-2.5 text-center">
                  <p className="font-mono text-[11px] sm:text-xs text-[#F7F2E7] tracking-wide">
                    {GALLERY_INFO.campaignUrlDisplay}
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN: Compare Trade-Offs Module & End-of-Quiz CTAs */}
          <div className="lg:col-span-6 space-y-6 max-w-xl mx-auto lg:max-w-none w-full">
            {/* Primary & Utility Action Buttons */}
            <section className="card-stock border border-[#231F1A] rounded-2xl p-5 sm:p-6 shadow-[4px_4px_0_#D9CDB8]">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F1A]">
                Share &amp; Keep Your Specimen
              </h2>
              <p className="text-sm text-[#5C5347] mt-1 leading-relaxed">
                Pass it on to your kakis and compare how you each love Singapore back.
              </p>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleShareWithKakis}
                  className="stamp-btn flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#B84A39] hover:bg-[#A33F30] text-[#FCF9F2] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 border border-[#231F1A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Share with Your Kakis</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={isDownloading}
                  className="stamp-btn-secondary min-h-[48px] px-5 py-3 rounded-xl bg-[#F3EBD8] hover:bg-[#EAE0C8] text-[#231F1A] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 border border-[#231F1A] cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isDownloading ? 'Saving…' : 'Save Result Card'}</span>
                </button>
              </div>
            </section>

            {/* Interactive "Compare Trade-Offs with a Friend" Module */}
            <section className="card-stock border border-[#231F1A] rounded-2xl p-5 sm:p-6 shadow-[4px_4px_0_#D9CDB8]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#1F5E5B] font-medium">
                    City Coexistence Matrix
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F1A] mt-0.5">
                    Compare Trade-Offs with a Friend
                  </h2>
                </div>
              </div>

              <p className="text-sm text-[#5C5347] mt-1.5 leading-relaxed">
                Select a friend’s Love Language (or tap your own) to see what sparks between you and where your urban
                instincts negotiate space.
              </p>

              {/* 5 Love Language Interactive Tabs */}
              <div
                className="mt-4 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Choose a friend's Singapore Love Language"
              >
                {LOVE_LANGUAGE_ORDER.map((lang) => {
                  const isActive = friendLanguage === lang;
                  const isOwn = lang === winner;
                  return (
                    <button
                      key={lang}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFriendLanguage(lang)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] ${
                        isActive
                          ? 'bg-[#1F5E5B] text-[#FCF9F2] border-[#231F1A] shadow-[0_2px_0_#231F1A]'
                          : 'bg-[#FCF9F2] text-[#231F1A] border-[#CFC3AE] hover:border-[#231F1A] hover:bg-[#F5EEDB]'
                      }`}
                    >
                      {lang}
                      {isOwn ? ' (You)' : ''}
                    </button>
                  );
                })}
              </div>

              {/* Comparison Output */}
              <motion.div
                key={`${winner}-${friendLanguage}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 pt-5 border-t border-[#E3D9C6] space-y-4"
                role="tabpanel"
              >
                <p className="font-mono text-xs text-[#5C5347] font-medium">
                  {comparison.pairTitle}
                </p>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#1F5E5B] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Shared Spark</span>
                  </h3>
                  <p className="mt-1 text-[15px] text-[#231F1A] leading-relaxed">
                    {comparison.sharedSpark}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECE4D3]">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#B84A39] font-semibold">
                    Give &amp; Take Trade-Off
                  </h3>
                  <p className="mt-1 font-serif text-base sm:text-lg font-semibold text-[#231F1A]">
                    {comparison.tradeOffHeading}
                  </p>
                  <p className="mt-1 text-[15px] text-[#3F382F] leading-relaxed">
                    {comparison.tradeOffDetail}
                  </p>
                </div>
              </motion.div>
            </section>

            {/* Secondary CTA: Visit Singapore City Gallery */}
            <section className="card-stock border border-[#231F1A] rounded-2xl p-5 sm:p-6 shadow-[4px_4px_0_#D9CDB8]">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#231F1A]">
                See How Singapore Balances Every Trade-Off
              </h2>
              <p className="text-sm text-[#5C5347] mt-1 leading-relaxed">
                Explore interactive models, historic shophouse stories, and future island blueprints in person at the
                revamped gallery.
              </p>

              <div className="mt-4">
                <a
                  href={GALLERY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stamp-btn w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1F5E5B] hover:bg-[#174A47] text-[#FCF9F2] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 border border-[#231F1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D32] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Visit Singapore City Gallery</span>
                </a>
                <p className="mt-2.5 text-center text-xs text-[#5C5347] leading-relaxed">
                  Free admission • Mon–Sat, 9am–5pm (Closed Sun &amp; PH) • 45 Maxwell Rd, S069118
                </p>
              </div>
            </section>

            {/* Subtle Retake Quiz Link */}
            <div className="pt-1 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onRetake}
                className="min-h-[44px] px-3 inline-flex items-center gap-2 text-sm font-medium text-[#5C5347] hover:text-[#231F1A] underline decoration-[#C87D32]/60 underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5E5B] rounded-lg"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <VisitorFooter />
    </motion.div>
  );
};
