"use client";

import { useState } from "react";
import Link from "next/link";
import { CANONICAL_BOOKS } from "@/lib/books-data";
import { useLanguage } from "@/context/LanguageContext";

interface SearchResultItem {
  verse: {
    id: string;
    bookId: string;
    chapterNumber: number;
    verseNumber: number;
    textEnglish: string;
    textTamil: string;
  };
  book: {
    id: string;
    order: number;
    testament: "OT" | "NT";
    nameEnglish: string;
    nameTamil: string;
    chaptersCount: number;
  };
}

export default function SearchPage() {
  const { language, mounted } = useLanguage();
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<"ALL" | "OT" | "NT">("ALL");
  const [bookFilter, setBookFilter] = useState("ALL");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [parsedReference, setParsedReference] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isTamil = mounted && language === "ta";

  const filteredBooks = CANONICAL_BOOKS.filter((b) => {
    if (testament === "ALL") return true;
    return b.testament === testament;
  });

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const params = new URLSearchParams({
        q,
        testament,
        book: bookFilter,
      });

      const res = await fetch(`/api/search?${params.toString()}`);
      if (!res.ok) {
        throw new Error(isTamil ? "தேடலின்போது பிழை ஏற்பட்டது." : "Search failed. Please try again.");
      }

      const data = await res.json();
      setResults(data.results || []);
      setTotalMatches(data.totalMatches || 0);
      setParsedReference(data.parsedReference || null);
    } catch (err: unknown) {
      console.error("Search error:", err);
      setError(isTamil ? "தேடலின்போது பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்." : "Failed to execute search. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickChip = (chipText: string) => {
    setQuery(chipText);
  };

  const handleCopy = async (item: SearchResultItem) => {
    const bookName = isTamil ? item.book.nameTamil : item.book.nameEnglish;
    const verseText = isTamil ? item.verse.textTamil : item.verse.textEnglish;
    const ref = `${bookName} ${item.verse.chapterNumber}:${item.verse.verseNumber}`;
    const textToCopy = `"${verseText}"\n— ${ref}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(item.verse.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const tryChips = isTamil
    ? ["யோவான் 3:16", "சங்கீதம் 23:1", "ஒளி", "அன்பு", "கிருபை"]
    : ["John 3:16", "Psalm 23:1", "light", "love", "grace"];

  return (
    <div className="w-full pb-20">
      {/* Search Header Banner (Strict single-language) */}
      <section className="bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-md">
        <div className="max-w-4xl mx-auto text-center space-y-2.5 sm:space-y-3">
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#d4af37] uppercase bg-[#0a1128]/80 px-3 py-1 rounded-full border border-[#d4af37]/40">
            {isTamil ? "வேத விசாரணை" : "Scripture Inquiry"}
          </span>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            {isTamil ? "வேத தேடல் இயந்திரம்" : "Bible Search Engine"}
          </h1>
          <p className="text-xs sm:text-sm text-[#f3ede0]/80 max-w-xl mx-auto px-2">
            {isTamil
              ? "66 புத்தகங்களில் உள்ள 31,106 வசனங்களை நேரடி குறிப்பு அல்லது சொற்கள் மூலம் தேடலாம்."
              : "Search 31,106 verses across all 66 canonical books by direct reference or keyword."}
          </p>
        </div>
      </section>

      {/* Search Input Box */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 -mt-6">
        <form
          onSubmit={handleSearch}
          className="bg-white p-3.5 sm:p-6 rounded-2xl border border-[#d4af37]/50 shadow-xl space-y-3 sm:space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-base">
                🔍
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isTamil
                    ? "வசன குறிப்பு (உதா: யோவான் 3:16) அல்லது சொல் (உதா: அன்பு) தேடுக..."
                    : "Search reference (e.g. John 3:16) or keyword (e.g. love, light)..."
                }
                className="w-full pl-10 pr-3.5 py-2.5 sm:py-3 rounded-xl border border-[#d4af37]/40 bg-[#faf7f0]/50 text-base sm:text-sm text-[#0a1128] placeholder:text-[#0a1128]/45 focus:outline-hidden focus:border-[#d4af37] focus:bg-white transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-6 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e8c76b] text-[#0a1128] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all min-h-[44px]"
            >
              {loading
                ? (isTamil ? "தேடுகிறது..." : "Searching...")
                : (isTamil ? "தேடு" : "Search")}
            </button>
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 text-xs">
            <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
              <label htmlFor="testament-select" className="font-semibold text-[#0a1128]/70 shrink-0">
                {isTamil ? "ஏற்பாடு:" : "Testament:"}
              </label>
              <select
                id="testament-select"
                value={testament}
                onChange={(e) => {
                  setTestament(e.target.value as "ALL" | "OT" | "NT");
                  setBookFilter("ALL");
                }}
                className="w-full sm:w-auto bg-[#faf7f0] border border-[#d4af37]/40 rounded-lg px-2.5 py-1.5 text-xs text-[#0a1128] focus:outline-hidden focus:border-[#d4af37]"
              >
                <option value="ALL">{isTamil ? "முழு வேதாகமம்" : "All Testaments"}</option>
                <option value="OT">{isTamil ? "பழைய ஏற்பாடு" : "Old Testament"}</option>
                <option value="NT">{isTamil ? "புதிய ஏற்பாடு" : "New Testament"}</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
              <label htmlFor="book-select" className="font-semibold text-[#0a1128]/70 shrink-0">
                {isTamil ? "புத்தகம்:" : "Book:"}
              </label>
              <select
                id="book-select"
                value={bookFilter}
                onChange={(e) => setBookFilter(e.target.value)}
                className="w-full sm:w-auto bg-[#faf7f0] border border-[#d4af37]/40 rounded-lg px-2.5 py-1.5 text-xs text-[#0a1128] focus:outline-hidden focus:border-[#d4af37] sm:max-w-[220px]"
              >
                <option value="ALL">{isTamil ? "அனைத்து புத்தகங்கள்" : "All Books"}</option>
                {filteredBooks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {isTamil ? b.nameTa : b.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick search suggestions (Strict single-language) */}
            <div className="flex items-center gap-1.5 w-full md:w-auto md:ml-auto overflow-x-auto no-scrollbar py-1 text-[11px] text-[#0a1128]/60 shrink-0">
              <span className="font-medium shrink-0">{isTamil ? "முயற்சி:" : "Try:"}</span>
              {tryChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleQuickChip(chip)}
                  className="shrink-0 px-2 py-0.5 rounded bg-[#f3ede0] hover:bg-[#d4af37]/20 text-[#8d6f1a] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>

      {/* Results Area */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-6 sm:mt-8">
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-5">
            {error}
          </div>
        )}

        {parsedReference && (
          <div className="mb-5 p-3 rounded-xl bg-[#0a1128] text-white border border-[#d4af37]/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-xs uppercase font-bold text-[#d4af37] bg-[#0f1c3f] px-2 py-0.5 rounded border border-[#d4af37]/30 shrink-0">
                {isTamil ? "நேரடி குறிப்பு" : "Direct Reference"}
              </span>
              <span className="text-xs sm:text-sm font-semibold truncate">{parsedReference}</span>
            </div>
          </div>
        )}

        {hasSearched && (
          <div className="flex items-center justify-between text-xs text-[#0a1128]/70 mb-4 pb-2 border-b border-[#d4af37]/30">
            <span>
              {isTamil
                ? `${totalMatches} வசனங்கள் கண்டறியப்பட்டன`
                : `Found ${totalMatches} matching ${totalMatches === 1 ? "verse" : "verses"}`}
            </span>
            {results.length < totalMatches && (
              <span className="text-[11px] text-[#8d6f1a]">
                {isTamil
                  ? `முதல் ${results.length} பொருத்தங்கள் காட்டப்படுகின்றன`
                  : `Showing top ${results.length} matches`}
              </span>
            )}
          </div>
        )}

        {loading && (
          <div className="py-12 sm:py-16 text-center">
            <div className="inline-block w-7 h-7 border-3 border-[#d4af37] border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-xs text-[#0a1128]/70">
              {isTamil ? "புனித வேதாகமத்தில் தேடுகிறது..." : "Searching sacred scriptures..."}
            </p>
          </div>
        )}

        {!loading && hasSearched && results.length === 0 && (
          <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-[#d4af37]/40 shadow-xs">
            <p className="text-sm sm:text-base font-semibold text-[#0a1128]">
              {isTamil ? "பொருந்தும் வசனங்கள் இல்லை" : "No matching verses found"}
            </p>
            <p className="text-xs text-[#0a1128]/70 mt-1 max-w-md mx-auto">
              {isTamil
                ? "உங்கள் எழுத்துப்பிழையை சரிபார்க்கவும், அல்லது ஏற்பாடு மற்றும் புத்தக வடிகட்டிகளை மாற்றவும்."
                : "Please check your spelling, try broader keywords, or ensure filters include your target scripture."}
            </p>
          </div>
        )}

        {!loading && !hasSearched && (
          <div className="p-6 sm:p-12 bg-white rounded-2xl border border-[#d4af37]/35 shadow-xs text-center space-y-3.5">
            <div className="text-3xl sm:text-4xl">📖</div>
            <h3 className="text-sm sm:text-lg font-bold text-[#0a1128]">
              {isTamil ? "புனித வேதாகமத்தைத் தேட தயார்" : "Ready to Search Sacred Scriptures"}
            </h3>
            <p className="text-xs sm:text-sm text-[#0a1128]/70 max-w-lg mx-auto leading-relaxed">
              {isTamil ? (
                <>
                  வசன குறிப்பை தட்டச்சு செய்யவும்:{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">யோவான் 3:16</code>,{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">சங்கீதம் 23:1</code>, அல்லது சொல் தேடவும்:{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">அன்பு</code>.
                </>
              ) : (
                <>
                  Type any reference like{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">John 3:16</code>,{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">Psalm 23:1</code>, or keyword like{" "}
                  <code className="bg-[#f3ede0] px-1 py-0.5 rounded font-mono text-[#8d6f1a]">love</code>.
                </>
              )}
            </p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="space-y-3.5 sm:space-y-4">
            {results.map((item) => {
              const bookName = isTamil ? item.book.nameTamil : item.book.nameEnglish;
              const verseText = isTamil ? item.verse.textTamil : item.verse.textEnglish;
              const ref = `${bookName} ${item.verse.chapterNumber}:${item.verse.verseNumber}`;

              return (
                <div
                  key={item.verse.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:border-[#d4af37] hover:shadow-md transition-all space-y-2.5 sm:space-y-3"
                >
                  {/* Result Item Header (Strict single-language) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#f3ede0]">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] sm:text-xs font-bold text-white bg-[#0a1128] px-2 py-0.5 rounded">
                        {ref}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        className="text-xs text-[#0a1128]/70 hover:text-[#0a1128] px-2.5 py-1 rounded bg-[#faf7f0] hover:bg-[#f3ede0] transition-colors min-h-[36px] cursor-pointer"
                      >
                        {copiedId === item.verse.id
                          ? (isTamil ? "நகலெடுக்கப்பட்டது" : "Copied!")
                          : (isTamil ? "நகலெடு" : "Copy")}
                      </button>
                      <Link
                        href={`/bible/${item.verse.bookId}/${item.verse.chapterNumber}`}
                        className="text-xs font-bold text-[#8d6f1a] hover:text-[#0a1128] px-2.5 py-1 rounded bg-[#f3ede0] hover:bg-[#d4af37]/30 transition-colors inline-flex items-center gap-1 min-h-[36px]"
                      >
                        <span>{isTamil ? "சூழல் படிக்க →" : "Read Context →"}</span>
                      </Link>
                    </div>
                  </div>

                  {/* Verse Text (Strict single-language) */}
                  <div className="text-xs sm:text-sm text-[#0a1128] leading-relaxed break-words">
                    <p className={isTamil ? "font-tamil text-sm sm:text-base text-[#0a1128]" : "font-serif text-[#0a1128]"}>
                      {verseText || (isTamil ? "வசனம் கிடைக்கவில்லை." : "Verse text unavailable.")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
