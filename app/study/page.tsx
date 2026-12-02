"use client";

import { useState } from "react";
import Link from "next/link";
import { useStudy } from "@/context/StudyContext";
import NoteModal from "@/components/reader/NoteModal";
import { Bookmark, Highlight, HighlightColor, VerseNote } from "@/types/study";
import { BibleBook, BibleVerse } from "@/types/bible";
import { useLanguage } from "@/context/LanguageContext";

const COLOR_BORDER_MAP: Record<HighlightColor, string> = {
  gold: "border-l-amber-500 bg-amber-50/50",
  emerald: "border-l-emerald-500 bg-emerald-50/50",
  amber: "border-l-orange-500 bg-orange-50/50",
  rose: "border-l-rose-500 bg-rose-50/50",
  sky: "border-l-sky-500 bg-sky-50/50",
};

const COLOR_DOT_MAP: Record<HighlightColor, string> = {
  gold: "bg-[#d4af37]",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  sky: "bg-sky-500",
};

export default function StudyPage() {
  const { bookmarks, highlights, notes, toggleBookmark, removeHighlight, deleteNote } = useStudy();
  const { language, mounted } = useLanguage();
  const [activeTab, setActiveTab] = useState<"bookmarks" | "highlights" | "notes">("bookmarks");
  const [editingNote, setEditingNote] = useState<VerseNote | null>(null);

  const isTamil = mounted && language === "ta";

  const highlightList = Object.values(highlights);

  return (
    <div className="w-full pb-20">
      {/* Header Banner (Strict single-language) */}
      <section className="bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-md">
        <div className="max-w-4xl mx-auto text-center space-y-2.5 sm:space-y-3">
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#d4af37] uppercase bg-[#0a1128]/80 px-3 py-1 rounded-full border border-[#d4af37]/40">
            {isTamil ? "தனிப்பட்ட வேத இருப்பு" : "Personal Scripture Vault"}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {isTamil ? "படிப்பு டாஷ்போர்டு" : "Study Dashboard"}
          </h1>
          <p className="text-xs sm:text-sm text-[#f3ede0]/80 max-w-xl mx-auto px-2">
            {isTamil
              ? "சேமித்த புக்மார்க்குகள், வண்ணக் குறியீட்டு முன்னிலைப்படுத்தல்கள் மற்றும் தனிப்பட்ட சிந்தனைகள்."
              : "Your saved bookmarks, color-coded highlights, and personal reflections."}
          </p>
        </div>
      </section>

      {/* Control Area & Tabs */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 -mt-6">
        {/* Navigation Tabs (Strict single-language) */}
        <div className="bg-white p-1.5 sm:p-2 rounded-2xl border border-[#d4af37]/50 shadow-xl flex items-center justify-between gap-1 sm:gap-2">
          {(["bookmarks", "highlights", "notes"] as const).map((tab) => {
            const tabTitle = tab === "bookmarks"
              ? (isTamil ? "🔖 புக்மார்க்கள்" : "🔖 Bookmarks")
              : tab === "highlights"
              ? (isTamil ? "✨ முன்னிலைப்படுத்தல்கள்" : "✨ Highlights")
              : (isTamil ? "📝 குறிப்புகள்" : "📝 Notes");

            const count = tab === "bookmarks"
              ? bookmarks.length
              : tab === "highlights"
              ? highlightList.length
              : notes.length;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 sm:py-2.5 px-1.5 sm:px-3 rounded-xl font-bold text-[11px] sm:text-sm flex items-center justify-center gap-1 sm:gap-2 transition-all min-h-[44px] cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#0a1128] text-[#d4af37] shadow-xs"
                    : "text-[#0a1128]/70 hover:bg-[#faf7f0]"
                }`}
              >
                <span className="truncate">{tabTitle}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold shrink-0 ${
                    activeTab === tab
                      ? "bg-[#d4af37]/25 text-[#d4af37]"
                      : "bg-[#f3ede0] text-[#0a1128]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="mt-6 sm:mt-8">
          {/* TAB 1: BOOKMARKS */}
          {activeTab === "bookmarks" && (
            <div>
              {bookmarks.length === 0 ? (
                <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-[#d4af37]/40 shadow-xs space-y-3">
                  <div className="text-3xl sm:text-4xl">🔖</div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0a1128]">
                    {isTamil ? "புக்மார்க்கள் இன்னும் சேமிக்கப்படவில்லை" : "No Bookmarks Saved Yet"}
                  </h3>
                  <p className="text-xs text-[#0a1128]/70 max-w-md mx-auto">
                    {isTamil
                      ? "வேத வாசிப்பானில் படிக்கும்போது, எந்த வசனத்திலும் புக்மார்க் ஐகானை தட்டி உங்கள் தனிப்பட்ட இருப்பில் சேமிக்கவும்."
                      : "While reading in the Bible Reader, tap the bookmark icon on any verse to save it for quick access."}
                  </p>
                  <Link
                    href="/bible/GEN/1"
                    className="inline-block mt-2 px-4 py-2 rounded-xl bg-[#0a1128] text-[#d4af37] text-xs font-bold hover:bg-[#162a5b]"
                  >
                    {isTamil ? "வேத வாசிப்பான் திற →" : "Open Bible Reader →"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5 sm:space-y-4">
                  {bookmarks.map((b) => {
                    const bookName = isTamil ? b.bookNameTa : b.bookNameEn;
                    const verseText = isTamil ? b.textTamil : b.textEnglish;
                    const ref = `${bookName} ${b.chapterNumber}:${b.verseNumber}`;

                    return (
                      <div
                        key={b.id}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:border-[#d4af37] transition-all space-y-2.5 sm:space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#f3ede0]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] sm:text-xs font-bold text-white bg-[#0a1128] px-2 py-0.5 rounded">
                              {ref}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => toggleBookmark(b)}
                              className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition-colors min-h-[36px] cursor-pointer"
                            >
                              {isTamil ? "நீக்கு" : "Remove"}
                            </button>
                            <Link
                              href={`/bible/${b.bookId}/${b.chapterNumber}`}
                              className="text-xs font-bold text-[#8d6f1a] hover:text-[#0a1128] px-2.5 py-1 rounded bg-[#f3ede0] hover:bg-[#d4af37]/30 transition-colors inline-flex items-center gap-1 min-h-[36px]"
                            >
                              <span>{isTamil ? "படிக்க →" : "Read →"}</span>
                            </Link>
                          </div>
                        </div>
                        <div className="text-xs sm:text-sm text-[#0a1128] leading-relaxed break-words">
                          <p className={isTamil ? "font-tamil" : "font-serif"}>{verseText}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: HIGHLIGHTS */}
          {activeTab === "highlights" && (
            <div>
              {highlightList.length === 0 ? (
                <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-[#d4af37]/40 shadow-xs space-y-3">
                  <div className="text-3xl sm:text-4xl">✨</div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0a1128]">
                    {isTamil ? "முன்னிலைப்படுத்தல்கள் இன்னும் சேமிக்கப்படவில்லை" : "No Highlights Saved Yet"}
                  </h3>
                  <p className="text-xs text-[#0a1128]/70 max-w-md mx-auto">
                    {isTamil
                      ? "வேத வாசிப்பானில் படிக்கும்போது, 5 வண்ணங்களில் ஒன்றை பயன்படுத்த வண்ண ஐகானை தட்டவும்."
                      : "While reading in the Bible Reader, tap the palette icon on any verse to apply an accent color."}
                  </p>
                  <Link
                    href="/bible/GEN/1"
                    className="inline-block mt-2 px-4 py-2 rounded-xl bg-[#0a1128] text-[#d4af37] text-xs font-bold hover:bg-[#162a5b]"
                  >
                    {isTamil ? "வேத வாசிப்பான் திற →" : "Open Bible Reader →"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5 sm:space-y-4">
                  {highlightList.map((h) => {
                    const bookName = isTamil ? h.bookNameTa : h.bookNameEn;
                    const verseText = isTamil ? h.textTamil : h.textEnglish;
                    const ref = `${bookName} ${h.chapterNumber}:${h.verseNumber}`;

                    return (
                      <div
                        key={h.id}
                        className={`p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 border-l-4 shadow-xs transition-all space-y-2.5 sm:space-y-3 ${
                          COLOR_BORDER_MAP[h.color] || ""
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#f3ede0]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${COLOR_DOT_MAP[h.color] || "bg-amber-400"}`}
                              title={h.color}
                            />
                            <span className="text-[11px] sm:text-xs font-bold text-white bg-[#0a1128] px-2 py-0.5 rounded">
                              {ref}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => removeHighlight(h.id)}
                              className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition-colors min-h-[36px] cursor-pointer"
                            >
                              {isTamil ? "நீக்கு" : "Remove"}
                            </button>
                            <Link
                              href={`/bible/${h.bookId}/${h.chapterNumber}`}
                              className="text-xs font-bold text-[#8d6f1a] hover:text-[#0a1128] px-2.5 py-1 rounded bg-[#f3ede0] hover:bg-[#d4af37]/30 transition-colors inline-flex items-center gap-1 min-h-[36px]"
                            >
                              <span>{isTamil ? "படிக்க →" : "Read →"}</span>
                            </Link>
                          </div>
                        </div>
                        <div className="text-xs sm:text-sm text-[#0a1128] leading-relaxed break-words">
                          <p className={isTamil ? "font-tamil" : "font-serif"}>{verseText}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: NOTES */}
          {activeTab === "notes" && (
            <div>
              {notes.length === 0 ? (
                <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-[#d4af37]/40 shadow-xs space-y-3">
                  <div className="text-3xl sm:text-4xl">📝</div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0a1128]">
                    {isTamil ? "குறிப்புகள் இன்னும் சேர்க்கப்படவில்லை" : "No Notes Added Yet"}
                  </h3>
                  <p className="text-xs text-[#0a1128]/70 max-w-md mx-auto">
                    {isTamil
                      ? "வேத வாசிப்பானில் படிக்கும்போது, உங்கள் சிந்தனைகளை எழுத குறிப்பு ஐகானை தட்டவும்."
                      : "While reading in the Bible Reader, tap the note icon on any verse to write your reflections."}
                  </p>
                  <Link
                    href="/bible/GEN/1"
                    className="inline-block mt-2 px-4 py-2 rounded-xl bg-[#0a1128] text-[#d4af37] text-xs font-bold hover:bg-[#162a5b]"
                  >
                    {isTamil ? "வேத வாசிப்பான் திற →" : "Open Bible Reader →"}
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5 sm:space-y-4">
                  {notes.map((n) => {
                    const bookName = isTamil ? n.bookNameTa : n.bookNameEn;
                    const verseText = isTamil ? n.textTamil : n.textEnglish;
                    const ref = `${bookName} ${n.chapterNumber}:${n.verseNumber}`;

                    return (
                      <div
                        key={n.verseId}
                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:border-[#d4af37] transition-all space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#f3ede0]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] sm:text-xs font-bold text-white bg-[#0a1128] px-2 py-0.5 rounded">
                              {ref}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => setEditingNote(n)}
                              className="text-xs text-[#8d6f1a] hover:text-[#0a1128] px-2 py-1 rounded bg-[#faf7f0] hover:bg-[#f3ede0] transition-colors min-h-[36px] cursor-pointer"
                            >
                              {isTamil ? "திருத்து" : "Edit"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const confirmMsg = isTamil ? "இந்த தனிப்பட்ட படிப்பு குறிப்பை நீக்கவா?" : "Delete this note?";
                                if (confirm(confirmMsg)) {
                                  deleteNote(n.verseId);
                                }
                              }}
                              className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50 transition-colors min-h-[36px] cursor-pointer"
                            >
                              {isTamil ? "நீக்கு" : "Delete"}
                            </button>
                            <Link
                              href={`/bible/${n.bookId}/${n.chapterNumber}`}
                              className="text-xs font-bold text-[#8d6f1a] hover:text-[#0a1128] px-2.5 py-1 rounded bg-[#f3ede0] hover:bg-[#d4af37]/30 transition-colors inline-flex items-center gap-1 min-h-[36px]"
                            >
                              <span>{isTamil ? "படிக்க →" : "Read →"}</span>
                            </Link>
                          </div>
                        </div>

                        {/* Scripture preview */}
                        <div className="p-2.5 rounded-lg bg-[#faf7f0] text-xs text-[#0a1128]/80">
                          <p className={isTamil ? "font-tamil" : "font-serif italic"}>&ldquo;{verseText}&rdquo;</p>
                        </div>

                        {/* Note text */}
                        <div className="p-3 rounded-xl bg-[#fcf4dc] border border-[#d4af37]/40 text-xs text-[#0a1128] space-y-1">
                          <span className="font-bold text-[#8d6f1a] block">
                            {isTamil ? "எனது சிந்தனை:" : "My Reflection:"}
                          </span>
                          <p className="whitespace-pre-wrap break-words">{n.noteText}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Note Editing Modal */}
      {editingNote && (
        <NoteModal
          isOpen={!!editingNote}
          onClose={() => setEditingNote(null)}
          book={
            {
              id: editingNote.bookId,
              order: 0,
              testament: "OT",
              nameEnglish: editingNote.bookNameEn,
              nameTamil: editingNote.bookNameTa,
              chaptersCount: 0,
            } as BibleBook
          }
          verse={
            {
              id: editingNote.verseId,
              bookId: editingNote.bookId,
              chapterNumber: editingNote.chapterNumber,
              verseNumber: editingNote.verseNumber,
              textEnglish: editingNote.textEnglish,
              textTamil: editingNote.textTamil,
            } as BibleVerse
          }
        />
      )}
    </div>
  );
}
