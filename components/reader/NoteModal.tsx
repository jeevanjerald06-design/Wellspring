"use client";

import { useState, useEffect } from "react";
import { BibleBook, BibleVerse } from "@/types/bible";
import { useStudy } from "@/context/StudyContext";
import { useLanguage } from "@/context/LanguageContext";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: BibleBook;
  verse: BibleVerse;
}

export default function NoteModal({ isOpen, onClose, book, verse }: NoteModalProps) {
  const { getNote, saveNote, deleteNote } = useStudy();
  const { language, mounted } = useLanguage();
  const existingNote = getNote(verse.id);
  const [text, setText] = useState("");

  const isTamil = mounted && language === "ta";

  useEffect(() => {
    setText(existingNote?.noteText || "");
  }, [existingNote, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!text.trim()) {
      if (existingNote) deleteNote(verse.id);
      onClose();
      return;
    }

    saveNote({
      verseId: verse.id,
      bookId: book.id,
      bookNameEn: book.nameEnglish,
      bookNameTa: book.nameTamil,
      chapterNumber: verse.chapterNumber,
      verseNumber: verse.verseNumber,
      textEnglish: verse.textEnglish,
      textTamil: verse.textTamil,
      noteText: text.trim(),
    });
    onClose();
  };

  const handleDelete = () => {
    const confirmMsg = isTamil ? "இந்த தனிப்பட்ட படிப்பு குறிப்பை நீக்கவா?" : "Delete this personal study note?";
    if (confirm(confirmMsg)) {
      deleteNote(verse.id);
      onClose();
    }
  };

  const bookName = isTamil ? book.nameTamil : book.nameEnglish;
  const verseText = isTamil ? verse.textTamil : verse.textEnglish;
  const verseRef = `${bookName} ${verse.chapterNumber}:${verse.verseNumber}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-lg max-h-[90vh] bg-[#fdfcf9] rounded-2xl shadow-2xl border border-[#d4af37]/40 flex flex-col overflow-hidden text-[#0a1128]">
        {/* Header (Strict single-language) */}
        <div className="bg-[#0a1128] text-white p-3.5 sm:p-5 flex items-center justify-between border-b border-[#d4af37]/30 shrink-0">
          <div className="min-w-0 pr-2">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#d4af37] block">
              {isTamil ? "தனிப்பட்ட படிப்பு குறிப்பு" : "Personal Study Note"}
            </span>
            <h3 className="text-sm sm:text-base font-bold text-white mt-0.5 truncate">
              {verseRef}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#f3ede0]/80 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label={isTamil ? "மூடு" : "Close"}
          >
            <svg className="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Verse preview (Strict single-language) */}
        <div className="p-3 sm:p-4 bg-[#faf7f0] border-b border-[#e9dec9] text-xs text-[#0a1128]/80 max-h-32 overflow-y-auto shrink-0">
          <p className={isTamil ? "font-tamil text-[#8d6f1a]" : "italic font-serif"}>
            &ldquo;{verseText}&rdquo;
          </p>
        </div>

        {/* Note Textarea */}
        <div className="p-3.5 sm:p-5 flex-1 overflow-y-auto">
          <label htmlFor="note-textarea" className="block text-xs font-semibold text-[#0a1128]/70 mb-1.5">
            {isTamil ? "உங்கள் சிந்தனைகள் & பிரதிபலிப்புகள்:" : "Your Insights & Reflections:"}
          </label>
          <textarea
            id="note-textarea"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              isTamil
                ? "இந்த வசனத்தில் உங்கள் படிப்பு குறிப்புகள், சிந்தனைகள் அல்லது உள்ளுணர்வுகளை எழுதுங்கள்..."
                : "Write your study notes, reflections, or insights on this verse..."
            }
            className="w-full p-3 text-base sm:text-sm rounded-xl bg-white border border-[#e9dec9] focus:outline-hidden focus:ring-2 focus:ring-[#d4af37] text-[#0a1128] placeholder-[#0a1128]/40 resize-none"
            autoFocus
          />
        </div>

        {/* Action Buttons */}
        <div className="p-3 sm:p-4 bg-[#faf7f0] border-t border-[#e9dec9] flex items-center justify-between gap-2 shrink-0">
          {existingNote ? (
            <button
              type="button"
              onClick={handleDelete}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer min-h-[38px]"
            >
              {isTamil ? "குறிப்பு நீக்கு" : "Delete Note"}
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#0a1128]/70 hover:bg-[#e9dec9] transition-colors cursor-pointer min-h-[38px]"
            >
              {isTamil ? "ரத்து செய்" : "Cancel"}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#d4af37] text-[#0a1128] hover:bg-[#e8c76b] shadow-xs transition-all cursor-pointer min-h-[38px]"
            >
              {isTamil ? "குறிப்பு சேமி" : "Save Note"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
