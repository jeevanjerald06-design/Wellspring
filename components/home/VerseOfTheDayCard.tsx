"use client";

import { useState } from "react";
import Link from "next/link";
import { BibleBook, BibleVerse } from "@/types/bible";
import { useLanguage } from "@/context/LanguageContext";

interface VerseOfTheDayCardProps {
  book: BibleBook;
  verse: BibleVerse;
}

export default function VerseOfTheDayCard({ book, verse }: VerseOfTheDayCardProps) {
  const { language, mounted } = useLanguage();
  const [copied, setCopied] = useState(false);

  const isTamil = mounted && language === "ta";

  // Strict single-language reference and text
  const bookName = isTamil ? book.nameTamil : book.nameEnglish;
  const verseText = isTamil ? verse.textTamil : verse.textEnglish;
  const referenceText = `${bookName} ${verse.chapterNumber}:${verse.verseNumber}`;
  
  const sourceLabel = isTamil ? "பரிசுத்த வேதாகமம்" : "World English Bible";
  const cardTitle = isTamil ? "இன்றைய இறைவசனம்" : "Verse of the Day";
  const refLabel = isTamil ? "வேத குறிப்பு" : "Reference";
  const copyLabel = isTamil ? "நகலெடு" : "Copy";
  const copiedLabel = isTamil ? "நகலெடுக்கப்பட்டது!" : "Copied!";
  const shareLabel = isTamil ? "பகிர்" : "Share";
  const readChapterLabel = isTamil ? "அதிகாரம் படிக்க" : "Read Chapter";

  const fullShareText = `"${verseText}"\n\n— ${referenceText}\n(${isTamil ? "உயிரூற்று" : "Wellspring"})`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullShareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn("Clipboard copy failed:", err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${cardTitle}: ${referenceText}`,
          text: fullShareText,
          url: window.location.href,
        });
      } catch {
        // user cancelled or share failed
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a1128] via-[#0f1c3f] to-[#162a5b] p-4 sm:p-7 md:p-8 text-white border border-[#d4af37]/50 shadow-2xl">
      <div className="relative z-10 flex flex-col justify-between h-full space-y-5">
        {/* Top Badges (Strict single-language, no tab selector) */}
        <div className="flex items-center justify-between gap-3 border-b border-[#d4af37]/25 pb-3.5">
          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d4af37]" />
            </span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#d4af37]">
              {cardTitle}
            </span>
          </div>

          <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-md bg-[#0a1128]/80 text-[#d4af37] border border-[#d4af37]/30">
            {sourceLabel}
          </span>
        </div>

        {/* Verse Text Area (Strictly single-language) */}
        <div className="my-1">
          <blockquote
            className={`text-base sm:text-lg md:text-xl leading-relaxed border-l-2 border-[#d4af37]/60 pl-3 sm:pl-4 ${
              isTamil
                ? "font-tamil text-[#f6e2a9]"
                : "font-serif text-[#fdfcf9] italic"
            }`}
          >
            &ldquo;{verseText || (isTamil ? "வசனம் ஏற்றப்படுகிறது..." : "Loading scripture...")}&rdquo;
          </blockquote>
        </div>

        {/* Footer Actions: Reference, Copy, Share, Context */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 border-t border-[#d4af37]/25">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#d4af37] block">
              {refLabel}
            </span>
            <span className="text-sm sm:text-base font-bold text-white tracking-wide block truncate">
              {referenceText}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopy}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${
                copied
                  ? "bg-emerald-500 text-white font-bold"
                  : "bg-white/10 hover:bg-white/20 text-[#fdfcf9] border border-white/20"
              }`}
            >
              {copied ? (
                <>
                  <svg className="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{copiedLabel}</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{copyLabel}</span>
                </>
              )}
            </button>

            {/* Share Button */}
            <button
              type="button"
              onClick={handleShare}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#fdfcf9] border border-white/20 flex items-center space-x-1.5 transition-all cursor-pointer min-h-[38px]"
            >
              <svg className="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              <span>{shareLabel}</span>
            </button>

            {/* Read Chapter in Context */}
            <Link
              href={`/bible/${book.id}/${verse.chapterNumber}`}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#d4af37] text-[#0a1128] hover:bg-[#e8c76b] transition-all flex items-center space-x-1 shadow-md min-h-[38px]"
            >
              <span>{readChapterLabel}</span>
              <svg className="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
