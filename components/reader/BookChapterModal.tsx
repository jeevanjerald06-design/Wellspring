"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { BibleBook } from "@/types/bible";
import { useLanguage } from "@/context/LanguageContext";

interface BookChapterModalProps {
  isOpen: boolean;
  onClose: () => void;
  books: BibleBook[];
  currentBookId: string;
  currentChapter: number;
}

export default function BookChapterModal({
  isOpen,
  onClose,
  books,
  currentBookId,
  currentChapter,
}: BookChapterModalProps) {
  const router = useRouter();
  const { language, mounted } = useLanguage();
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(() => {
    return books.find((b) => b.id === currentBookId) || books[0] || null;
  });
  const [testamentFilter, setTestamentFilter] = useState<"ALL" | "OT" | "NT">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const isTamil = mounted && language === "ta";

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (testamentFilter !== "ALL" && b.testament !== testamentFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesEn = b.nameEnglish.toLowerCase().includes(q);
        const matchesTa = b.nameTamil.toLowerCase().includes(q);
        const matchesId = b.id.toLowerCase().includes(q);
        return matchesEn || matchesTa || matchesId;
      }
      return true;
    });
  }, [books, testamentFilter, searchQuery]);

  if (!isOpen) return null;

  const handleSelectChapter = (chapterNum: number) => {
    if (!selectedBook) return;
    onClose();
    router.push(`/bible/${selectedBook.id}/${chapterNum}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[85vh] bg-[#fdfcf9] rounded-2xl shadow-2xl border border-[#d4af37]/40 flex flex-col overflow-hidden text-[#0a1128]">
        {/* Header (Strict single-language) */}
        <div className="bg-[#0a1128] text-white p-3.5 sm:p-5 border-b border-[#d4af37]/30 flex items-center justify-between">
          <div className="min-w-0 pr-2">
            <h2 className="text-base sm:text-xl font-bold tracking-tight text-white flex items-center space-x-2 truncate">
              <span>{isTamil ? "வேதப் பகுதி தேர்ந்தெடு" : "Select Scripture"}</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-[#f3ede0]/70 mt-0.5 truncate">
              {isTamil
                ? "பழைய மற்றும் புதிய ஏற்பாட்டின் 66 புத்தகங்களிலிருந்து தேர்ந்தெடுக்கவும்"
                : "Choose from 66 Books across Old & New Testaments"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-lg text-[#f3ede0] hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label={isTamil ? "மூடு" : "Close"}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Search & Testament Filters (Strict single-language) */}
        <div className="p-3 sm:p-4 bg-[#faf7f0] border-b border-[#e9dec9] flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-stretch sm:items-center justify-between">
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder={isTamil ? "புத்தகம் தேடுக..." : "Search book..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg bg-white border border-[#e9dec9] focus:outline-hidden focus:ring-2 focus:ring-[#d4af37] text-[#0a1128]"
            />
            <svg
              className="w-4 h-4 absolute left-3 top-2.5 text-[#0a1128]/50 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-1.5 w-full sm:w-auto bg-white p-1 rounded-lg border border-[#e9dec9]">
            <button
              type="button"
              onClick={() => setTestamentFilter("ALL")}
              className={`flex-1 sm:flex-none px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                testamentFilter === "ALL"
                  ? "bg-[#0a1128] text-white shadow-xs"
                  : "text-[#0a1128]/70 hover:text-[#0a1128]"
              }`}
            >
              {isTamil ? "அனைத்தும் (66)" : "All (66)"}
            </button>
            <button
              type="button"
              onClick={() => setTestamentFilter("OT")}
              className={`flex-1 sm:flex-none px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                testamentFilter === "OT"
                  ? "bg-[#0a1128] text-white shadow-xs"
                  : "text-[#0a1128]/70 hover:text-[#0a1128]"
              }`}
            >
              {isTamil ? "பழைய ஏற்பாடு (39)" : "OT (39)"}
            </button>
            <button
              type="button"
              onClick={() => setTestamentFilter("NT")}
              className={`flex-1 sm:flex-none px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-all cursor-pointer min-h-[36px] ${
                testamentFilter === "NT"
                  ? "bg-[#0a1128] text-white shadow-xs"
                  : "text-[#0a1128]/70 hover:text-[#0a1128]"
              }`}
            >
              {isTamil ? "புதிய ஏற்பாடு (27)" : "NT (27)"}
            </button>
          </div>
        </div>

        {/* Content Columns: Books List (Left) & Chapters (Right) */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Books List */}
          <div className="md:col-span-6 lg:col-span-5 border-b md:border-b-0 md:border-r border-[#e9dec9] overflow-y-auto max-h-[35vh] md:max-h-none p-2 space-y-1">
            {filteredBooks.map((b) => {
              const isSelected = selectedBook?.id === b.id;
              const isCurrent = currentBookId === b.id;
              const displayName = isTamil ? b.nameTamil : b.nameEnglish;

              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBook(b)}
                  className={`w-full text-left px-2.5 py-1.5 sm:py-2 rounded-lg flex items-center justify-between text-xs sm:text-sm transition-all cursor-pointer min-h-[38px] ${
                    isSelected
                      ? "bg-[#0a1128] text-white font-semibold shadow-xs"
                      : "hover:bg-[#f3ede0] text-[#0a1128]"
                  }`}
                >
                  <div className="flex items-center space-x-2 truncate">
                    <span
                      className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-mono ${
                        isSelected
                          ? "bg-[#d4af37] text-[#0a1128] font-bold"
                          : "bg-[#e9dec9] text-[#0a1128]/70"
                      }`}
                    >
                      {b.order}
                    </span>
                    <span className="truncate font-semibold">{displayName}</span>
                  </div>

                  {isCurrent && (
                    <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/40 uppercase font-bold shrink-0">
                      {isTamil ? "வாசிக்கிறது" : "Reading"}
                    </span>
                  )}
                </button>
              );
            })}

            {filteredBooks.length === 0 && (
              <div className="p-6 text-center text-xs text-[#0a1128]/60">
                {isTamil ? "பொருந்தும் புத்தகங்கள் இல்லை." : "No matching books found."}
              </div>
            )}
          </div>

          {/* Chapters Grid */}
          <div className="md:col-span-6 lg:col-span-7 p-3.5 sm:p-6 overflow-y-auto bg-[#faf7f0] max-h-[42vh] md:max-h-none">
            {selectedBook ? (
              <div>
                <div className="flex items-center justify-between border-b border-[#e9dec9] pb-2.5 mb-3.5">
                  <div className="min-w-0 pr-2">
                    <span className="text-[10px] font-semibold text-[#8d6f1a] uppercase tracking-wider block">
                      {selectedBook.testament === "OT"
                        ? (isTamil ? "பழைய ஏற்பாடு" : "Old Testament")
                        : (isTamil ? "புதிய ஏற்பாடு" : "New Testament")}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0a1128] truncate">
                      {isTamil ? selectedBook.nameTamil : selectedBook.nameEnglish}
                    </h3>
                  </div>
                  <span className="text-xs text-[#0a1128]/70 shrink-0">
                    {selectedBook.chaptersCount} {isTamil ? "அதிகாரங்கள்" : "Chapters"}
                  </span>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-5 lg:grid-cols-6 gap-2">
                  {Array.from({ length: selectedBook.chaptersCount }, (_, i) => i + 1).map((ch) => {
                    const isCurrentChapter =
                      currentBookId === selectedBook.id && currentChapter === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleSelectChapter(ch)}
                        className={`h-10 sm:h-11 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center transition-all cursor-pointer min-h-[40px] ${
                          isCurrentChapter
                            ? "bg-[#d4af37] text-[#0a1128] shadow-md ring-2 ring-[#0a1128] font-bold"
                            : "bg-white border border-[#e9dec9] text-[#0a1128] hover:bg-[#0a1128] hover:text-white hover:border-[#0a1128]"
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-xs sm:text-sm text-[#0a1128]/60">
                {isTamil ? "அதிகாரங்களைப் பார்க்க புத்தகத்தைத் தேர்ந்தெடுக்கவும்" : "Select a book to view chapters"}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
