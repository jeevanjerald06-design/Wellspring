"use client";

import { useState } from "react";
import { BibleBook, BibleVerse } from "@/types/bible";
import { useStudy } from "@/context/StudyContext";
import { HighlightColor } from "@/types/study";
import NoteModal from "./NoteModal";
import { useLanguage } from "@/context/LanguageContext";

interface VerseCardProps {
  book: BibleBook;
  verse: BibleVerse;
  fontSize: "sm" | "base" | "lg" | "xl";
}

const HIGHLIGHT_STYLES: Record<HighlightColor, { bg: string; border: string }> = {
  gold: { bg: "bg-amber-100/70 dark:bg-amber-950/40", border: "border-amber-400" },
  emerald: { bg: "bg-emerald-100/70 dark:bg-emerald-950/40", border: "border-emerald-400" },
  amber: { bg: "bg-orange-100/70 dark:bg-orange-950/40", border: "border-orange-400" },
  rose: { bg: "bg-rose-100/70 dark:bg-rose-950/40", border: "border-rose-400" },
  sky: { bg: "bg-sky-100/70 dark:bg-sky-950/40", border: "border-sky-400" },
};

export default function VerseCard({
  book,
  verse,
  fontSize,
}: VerseCardProps) {
  const { isBookmarked, toggleBookmark, getHighlight, setHighlight, removeHighlight, getNote } = useStudy();
  const { language, mounted } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  const isTamil = mounted && language === "ta";

  const bookmarked = isBookmarked(verse.id);
  const currentHighlight = getHighlight(verse.id);
  const currentNote = getNote(verse.id);

  const fontClass = {
    sm: "text-xs sm:text-sm leading-relaxed",
    base: "text-sm sm:text-base md:text-lg leading-relaxed",
    lg: "text-base sm:text-lg md:text-xl leading-relaxed",
    xl: "text-lg sm:text-xl md:text-2xl leading-relaxed",
  }[fontSize];

  const bookName = isTamil ? book.nameTamil : book.nameEnglish;
  const verseText = isTamil ? verse.textTamil : verse.textEnglish;
  const verseRef = `${bookName} ${verse.chapterNumber}:${verse.verseNumber}`;

  const handleCopy = async () => {
    const textToCopy = `"${verseText}"\n— ${verseRef}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleToggleBookmark = () => {
    toggleBookmark({
      id: verse.id,
      bookId: book.id,
      bookNameEn: book.nameEnglish,
      bookNameTa: book.nameTamil,
      chapterNumber: verse.chapterNumber,
      verseNumber: verse.verseNumber,
      textEnglish: verse.textEnglish,
      textTamil: verse.textTamil,
    });
  };

  const handleSelectColor = (color: HighlightColor) => {
    setHighlight({
      id: verse.id,
      bookId: book.id,
      bookNameEn: book.nameEnglish,
      bookNameTa: book.nameTamil,
      chapterNumber: verse.chapterNumber,
      verseNumber: verse.verseNumber,
      textEnglish: verse.textEnglish,
      textTamil: verse.textTamil,
      color,
    });
    setShowColorPicker(false);
  };

  const handleClearHighlight = () => {
    removeHighlight(verse.id);
    setShowColorPicker(false);
  };

  return (
    <article
      id={`v${verse.verseNumber}`}
      className={`p-3.5 sm:p-5 rounded-xl border transition-all scroll-mt-28 ${
        currentHighlight
          ? `${HIGHLIGHT_STYLES[currentHighlight.color].bg} border-l-4 ${HIGHLIGHT_STYLES[currentHighlight.color].border}`
          : "bg-white border-[#d4af37]/30 hover:border-[#d4af37]/70"
      }`}
    >
      {/* Verse Header Row (Strictly single-language) */}
      <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#e9dec9]/60">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#0a1128] text-[#d4af37] text-xs font-bold">
            {verse.verseNumber}
          </span>
          <span className="text-[11px] sm:text-xs text-[#0a1128]/70 font-semibold">
            {verseRef}
          </span>
        </div>

        {/* Action Buttons: Note, Highlight, Bookmark, Copy */}
        <div className="flex items-center space-x-1 shrink-0">
          {/* Note Button */}
          <button
            type="button"
            onClick={() => setNoteModalOpen(true)}
            className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
              currentNote
                ? "bg-[#d4af37]/30 text-[#8d6f1a] font-bold"
                : "text-[#0a1128]/60 hover:text-[#0a1128] hover:bg-[#e9dec9]"
            }`}
            title={currentNote ? (isTamil ? "குறிப்பு திருத்த" : "Edit note") : (isTamil ? "குறிப்பு சேர்க்க" : "Add note")}
            aria-label={currentNote ? (isTamil ? "குறிப்பு திருத்த" : "Edit note") : (isTamil ? "குறிப்பு சேர்க்க" : "Add note")}
          >
            <span className="text-sm select-none pointer-events-none">📝</span>
          </button>

          {/* Highlight Color Picker Toggle */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="p-1.5 rounded-md text-xs text-[#0a1128]/60 hover:text-[#0a1128] hover:bg-[#e9dec9] transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
              title={isTamil ? "வசனம் முன்னிலைப்படுத்து" : "Highlight verse"}
              aria-label={isTamil ? "வசனம் முன்னிலைப்படுத்து" : "Highlight verse"}
            >
              <span className="text-sm select-none pointer-events-none">🎨</span>
            </button>

            {showColorPicker && (
              <div className="absolute right-0 top-full mt-1 z-30 p-2 rounded-xl bg-white shadow-xl border border-[#e9dec9] flex items-center space-x-1.5 animate-in fade-in duration-150">
                {(["gold", "emerald", "amber", "rose", "sky"] as HighlightColor[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleSelectColor(c)}
                    className={`w-5 h-5 rounded-full border border-black/20 transition-transform hover:scale-125 cursor-pointer ${
                      c === "gold"
                        ? "bg-[#d4af37]"
                        : c === "emerald"
                        ? "bg-emerald-500"
                        : c === "amber"
                        ? "bg-amber-500"
                        : c === "rose"
                        ? "bg-rose-500"
                        : "bg-sky-500"
                    }`}
                    title={c}
                  />
                ))}
                {currentHighlight && (
                  <button
                    type="button"
                    onClick={handleClearHighlight}
                    className="p-1 rounded text-xs text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title={isTamil ? "நீக்கு" : "Remove"}
                  >
                    ✕
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Bookmark Toggle */}
          <button
            type="button"
            onClick={handleToggleBookmark}
            className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
              bookmarked
                ? "bg-[#d4af37] text-[#0a1128]"
                : "text-[#0a1128]/60 hover:text-[#0a1128] hover:bg-[#e9dec9]"
            }`}
            title={bookmarked ? (isTamil ? "புக்மார்க் நீக்கு" : "Remove bookmark") : (isTamil ? "புக்மார்க்" : "Bookmark")}
            aria-label={bookmarked ? (isTamil ? "புக்மார்க் நீக்கு" : "Remove bookmark") : (isTamil ? "புக்மார்க்" : "Bookmark")}
          >
            <svg
              className="w-4 h-4 pointer-events-none"
              fill={bookmarked ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </button>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ${
              copied
                ? "bg-emerald-500 text-white"
                : "text-[#0a1128]/60 hover:text-[#0a1128] hover:bg-[#e9dec9]"
            }`}
            title={copied ? (isTamil ? "நகலெடுக்கப்பட்டது" : "Copied!") : (isTamil ? "நகலெடு" : "Copy")}
            aria-label={copied ? (isTamil ? "நகலெடுக்கப்பட்டது" : "Copied!") : (isTamil ? "நகலெடு" : "Copy")}
          >
            {copied ? (
              <svg className="w-4 h-4 text-white pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Verse Content (Strict single-language) */}
      <div className="mt-1 break-words">
        <p
          className={`${
            isTamil
              ? "font-tamil text-[#0a1128]"
              : "font-serif text-[#0a1128]"
          } ${fontClass}`}
        >
          {verseText || (isTamil ? "வசனம் கிடைக்கவில்லை." : "Verse text unavailable.")}
        </p>
      </div>

      {/* Note Preview if note exists */}
      {currentNote && (
        <div className="mt-3 p-3 rounded-lg bg-[#fcf4dc] border border-[#d4af37]/40 text-xs text-[#0a1128] flex items-start space-x-2">
          <span className="text-[#b79227] font-bold">📝</span>
          <div className="flex-1 min-w-0">
            <span className="font-bold text-[#8d6f1a] block mb-0.5">
              {isTamil ? "தனிப்பட்ட குறிப்பு:" : "Personal Note:"}
            </span>
            <p className="whitespace-pre-wrap break-words">{currentNote.noteText}</p>
          </div>
        </div>
      )}

      {/* Note Modal */}
      {noteModalOpen && (
        <NoteModal
          isOpen={noteModalOpen}
          onClose={() => setNoteModalOpen(false)}
          book={book}
          verse={verse}
        />
      )}
    </article>
  );
}
