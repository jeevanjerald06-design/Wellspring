"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BibleBook, BibleVerse } from "@/types/bible";
import VerseCard from "@/components/reader/VerseCard";
import BookChapterModal from "@/components/reader/BookChapterModal";
import { useLanguage } from "@/context/LanguageContext";

interface ReaderContainerProps {
  book: BibleBook;
  chapterNumber: number;
  verses: BibleVerse[];
  prevChapter: { bookId: string; chapter: number } | null;
  nextChapter: { bookId: string; chapter: number } | null;
  allBooks: BibleBook[];
}

const FONT_STORAGE_KEY = "wellspring_reader_font_size_v1";
const LEGACY_FONT_STORAGE_KEY = "bkh_reader_font_size_v1";

export default function ReaderContainer({
  book,
  chapterNumber,
  verses,
  prevChapter,
  nextChapter,
  allBooks,
}: ReaderContainerProps) {
  const router = useRouter();
  const { language, mounted } = useLanguage();
  const [fontSize, setFontSizeState] = useState<"sm" | "base" | "lg" | "xl">("base");
  const [modalOpen, setModalOpen] = useState(false);

  const isTamil = mounted && language === "ta";

  // Restore persisted font size from localStorage
  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(FONT_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_FONT_STORAGE_KEY);
      if (saved === "sm" || saved === "base" || saved === "lg" || saved === "xl") {
        setFontSizeState(saved);
      }
    } catch (err) {
      console.warn("Could not load font size preference:", err);
    }
  }, []);

  const fontSizes: Array<"sm" | "base" | "lg" | "xl"> = ["sm", "base", "lg", "xl"];

  const setFontSize = (size: "sm" | "base" | "lg" | "xl") => {
    setFontSizeState(size);
    try {
      localStorage.setItem(FONT_STORAGE_KEY, size);
      localStorage.setItem(LEGACY_FONT_STORAGE_KEY, size);
    } catch (err) {
      console.warn("Failed saving font size:", err);
    }
  };

  const handleFontDecrease = () => {
    const idx = fontSizes.indexOf(fontSize);
    if (idx > 0) {
      setFontSize(fontSizes[idx - 1]);
    }
  };

  const handleFontIncrease = () => {
    const idx = fontSizes.indexOf(fontSize);
    if (idx < fontSizes.length - 1) {
      setFontSize(fontSizes[idx + 1]);
    }
  };

  const handleChapterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const targetCh = parseInt(e.target.value, 10);
    if (!isNaN(targetCh)) {
      router.push(`/bible/${book.id}/${targetCh}`);
    }
  };

  const bookName = isTamil ? book.nameTamil : book.nameEnglish;
  const testamentLabel = book.testament === "OT"
    ? (isTamil ? "பழைய ஏற்பாடு" : "Old Testament")
    : (isTamil ? "புதிய ஏற்பாடு" : "New Testament");

  return (
    <div className="w-full min-h-screen pb-28 sm:pb-24">
      {/* Chapter Top Control Bar */}
      <section className="bg-[#0a1128] text-white border-b border-[#d4af37]/40 sticky top-16 sm:top-20 z-30 shadow-md">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
            {/* Book Title & Chapter Info (Strict single-language) */}
            <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f1c3f] border border-[#d4af37]/40 hover:border-[#d4af37] hover:bg-[#162a5b] active:scale-95 transition-all text-left cursor-pointer min-h-[44px]"
                title={isTamil ? "புத்தகம் அல்லது அதிகாரம் மாற்ற தட்டவும்" : "Click to switch book or chapter"}
              >
                <div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="font-extrabold text-white text-sm sm:text-lg group-hover:text-[#d4af37] transition-colors">
                      {bookName}
                    </span>
                    <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37] font-bold">
                      {isTamil ? "அதி" : "Ch"} {chapterNumber}
                    </span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#f3ede0]/75 font-medium truncate">
                    {testamentLabel}
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs text-[#d4af37] ml-0.5 select-none pointer-events-none">▼</span>
              </button>

              <span className="hidden md:inline-block text-[11px] font-bold px-2.5 py-1 rounded bg-[#0f1c3f] border border-[#d4af37]/30 text-[#d4af37] uppercase">
                {testamentLabel}
              </span>

              {/* Direct Chapter Select Dropdown */}
              <div className="flex items-center gap-1 text-[11px] sm:text-xs text-[#f3ede0]/75">
                <span className="hidden sm:inline">{isTamil ? "அதிகாரம்:" : "Chapter:"}</span>
                <select
                  value={chapterNumber}
                  onChange={handleChapterChange}
                  className="bg-[#0f1c3f] text-white border border-[#d4af37]/40 rounded-lg px-2 py-1 text-xs focus:outline-hidden focus:border-[#d4af37] min-h-[38px] cursor-pointer"
                >
                  {Array.from({ length: book.chaptersCount }, (_, i) => i + 1).map((ch) => (
                    <option key={ch} value={ch} className="bg-[#0a1128] text-white">
                      {ch}
                    </option>
                  ))}
                </select>
                <span className="text-[10px] sm:text-xs">/ {book.chaptersCount}</span>
              </div>
            </div>

            {/* Controls: Edition Tag & Font Size */}
            <div className="flex items-center justify-between sm:justify-end gap-2 overflow-x-auto no-scrollbar py-0.5">
              {/* Scripture Edition Tag */}
              <span className="text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-[#0f1c3f] text-[#d4af37] border border-[#d4af37]/40 whitespace-nowrap">
                {isTamil ? "பரிசுத்த வேதாகமம்" : "World English Bible"}
              </span>

              {/* Font Size Adjusters */}
              <div className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#0f1c3f] p-1 border border-[#d4af37]/40 text-xs">
                <button
                  type="button"
                  onClick={handleFontDecrease}
                  disabled={fontSize === "sm"}
                  className="w-9 h-9 sm:w-8 sm:h-8 min-h-[36px] min-w-[36px] rounded-lg bg-[#0a1128] border border-[#d4af37]/30 text-[#f3ede0] hover:text-[#d4af37] hover:border-[#d4af37] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs active:scale-95 transition-all cursor-pointer select-none"
                  title={isTamil ? "சிறிய எழுத்து அளவு" : "Smaller text size"}
                  aria-label={isTamil ? "சிறிய எழுத்து அளவு" : "Smaller text size"}
                >
                  A-
                </button>
                <span className="text-[11px] uppercase font-extrabold text-[#d4af37] px-1 text-center min-w-[28px] select-none">
                  {fontSize}
                </span>
                <button
                  type="button"
                  onClick={handleFontIncrease}
                  disabled={fontSize === "xl"}
                  className="w-9 h-9 sm:w-8 sm:h-8 min-h-[36px] min-w-[36px] rounded-lg bg-[#0a1128] border border-[#d4af37]/30 text-[#f3ede0] hover:text-[#d4af37] hover:border-[#d4af37] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs active:scale-95 transition-all cursor-pointer select-none"
                  title={isTamil ? "பெரிய எழுத்து அளவு" : "Larger text size"}
                  aria-label={isTamil ? "பெரிய எழுத்து அளவு" : "Larger text size"}
                >
                  A+
                </button>
              </div>

              {/* Select Book/Chapter Button */}
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-[#d4af37] text-[#0a1128] font-bold text-xs hover:bg-[#e8c76b] active:scale-95 transition-all cursor-pointer min-h-[36px] flex items-center justify-center"
              >
                {isTamil ? "நூல்கள் ▾" : "Books ▾"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Chapter Verses List */}
      <main className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-5 sm:pt-8">
        {/* Chapter Header Banner (Strict single-language) */}
        <div className="text-center py-4 sm:py-6 mb-6 sm:mb-8 border-b border-[#d4af37]/30 bg-white/70 rounded-2xl p-4 sm:p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8d6f1a]">
            {testamentLabel}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0a1128] mt-1">
            {bookName} {isTamil ? `${chapterNumber}-ம் அதிகாரம்` : `Chapter ${chapterNumber}`}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#0a1128]/70 mt-1">
            {isTamil
              ? `${verses.length} வசனங்கள்`
              : `${verses.length} Verses`}
          </p>
        </div>

        {/* Verses Container */}
        {verses.length > 0 ? (
          <div className="space-y-3.5 sm:space-y-4">
            {verses.map((v) => (
              <VerseCard
                key={v.id}
                book={book}
                verse={v}
                fontSize={fontSize}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-[#d4af37]/40 shadow-xs">
            <p className="text-sm sm:text-base text-[#0a1128]/70">
              {isTamil
                ? "இந்த அதிகாரத்திற்கான வசனங்கள் கிடைக்கவில்லை."
                : "No verses found for this chapter."}
            </p>
            <Link
              href="/bible"
              className="mt-4 inline-block px-4 py-2 rounded-lg bg-[#0a1128] text-white text-xs font-semibold hover:bg-[#162a5b]"
            >
              {isTamil ? "அனைத்து நூல்களையும் காண்க" : "Browse All Books"}
            </Link>
          </div>
        )}
      </main>

      {/* Sticky Bottom Navigation Bar (Strict single-language) */}
      <footer className="fixed bottom-0 inset-x-0 bg-[#faf7f0]/95 backdrop-blur-md border-t border-[#d4af37]/40 py-2.5 sm:py-3 z-30 shadow-lg pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {prevChapter ? (
            <Link
              href={`/bible/${prevChapter.bookId}/${prevChapter.chapter}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white border border-[#d4af37]/60 text-[#0a1128] font-bold text-xs hover:bg-[#0a1128] hover:text-[#d4af37] transition-all shadow-xs min-h-[38px]"
            >
              <span>←</span>
              <span className="truncate max-w-[120px] sm:max-w-none">
                {isTamil ? "முந்தைய அதிகாரம்" : "Previous Chapter"}
              </span>
            </Link>
          ) : (
            <div className="text-[11px] sm:text-xs text-[#0a1128]/40 px-2 py-1.5">
              {isTamil ? "ஆரம்பம்" : "Start"}
            </div>
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs text-[#8d6f1a] font-bold hover:underline px-2 py-1 shrink-0 cursor-pointer min-h-[38px] flex items-center"
          >
            ↑ {isTamil ? "மேலே" : "Top"}
          </button>

          {nextChapter ? (
            <Link
              href={`/bible/${nextChapter.bookId}/${nextChapter.chapter}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#0a1128] border border-[#d4af37]/60 text-[#d4af37] font-bold text-xs hover:bg-[#162a5b] transition-all shadow-xs min-h-[38px]"
            >
              <span className="truncate max-w-[120px] sm:max-w-none">
                {isTamil ? "அடுத்த அதிகாரம்" : "Next Chapter"}
              </span>
              <span>→</span>
            </Link>
          ) : (
            <div className="text-[11px] sm:text-xs text-[#0a1128]/40 px-2 py-1.5">
              {isTamil ? "முடிவு" : "End"}
            </div>
          )}
        </div>
      </footer>

      {/* Book & Chapter Selection Modal */}
      <BookChapterModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        books={allBooks}
        currentBookId={book.id}
        currentChapter={chapterNumber}
      />
    </div>
  );
}
