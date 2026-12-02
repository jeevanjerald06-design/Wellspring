"use client";

import Link from "next/link";
import VerseOfTheDayCard from "@/components/home/VerseOfTheDayCard";
import { getVerseOfTheDay } from "@/lib/bible-service";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useState } from "react";
import { BibleBook, BibleVerse } from "@/types/bible";

interface VotdData {
  book: BibleBook;
  verse: BibleVerse;
}

export default function Home() {
  const { t, tr, language, mounted } = useLanguage();
  const [votd, setVotd] = useState<VotdData | null>(null);

  const isTamil = mounted && language === "ta";

  useEffect(() => {
    getVerseOfTheDay().then((data) => setVotd(data));
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-14 sm:py-20 lg:py-24 px-3.5 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0a1128]/70 border border-[#d4af37]/50 shadow-xs max-w-full">
            <span className="w-2 h-2 shrink-0 rounded-full bg-[#d4af37] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#d4af37] uppercase truncate">
              {isTamil ? SITE_CONFIG.taglineTamil : SITE_CONFIG.tagline}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {isTamil ? SITE_CONFIG.nameTamil : SITE_CONFIG.name}
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#f3ede0]/85 leading-relaxed font-light px-2">
            {isTamil
              ? "ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள். 66 நியமன புத்தகங்களை உள்ளடக்கிய பரிசுத்த வேதாகமத்தை வாசிக்கவும், அதிகாரங்களை ஒப்பிடவும், ஆழமான கேள்விகளை AI உதவியாளரிடம் கேட்கவும் உதவும் முழுமையான வேத ஆய்வு தளம்."
              : "Discover the Living Word. A reverent Scripture study platform featuring the World English Bible (WEB) across all 66 canonical books with synchronized reading, instant search, personal study notes, and an AI-powered Scripture assistant."}
          </p>

          {/* Call to Actions */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              href="/bible/GEN/1"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e8c76b] text-[#0a1128] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
            >
              <span>{isTamil ? "வேத வாசிப்பைத் தொடங்குக" : "Start Reading Bible"}</span>
              <span>→</span>
            </Link>
            <Link
              href="/assistant"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0f1c3f] to-[#162a5b] text-[#faf7f0] border border-[#d4af37] font-bold text-xs sm:text-sm hover:bg-[#d4af37]/20 transition-all shadow-md"
            >
              <span>{isTamil ? "AI வேத உதவியாளர்" : "AI Bible Assistant"}</span>
              <span className="text-[#d4af37]">✨</span>
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0a1128]/80 text-[#faf7f0] border border-[#d4af37]/60 font-semibold text-xs sm:text-sm hover:bg-[#d4af37]/15 transition-all"
            >
              <span>{isTamil ? "வேதம் தேடுக" : "Search Scripture"}</span>
              <span className="text-[#d4af37]">🔍</span>
            </Link>
          </div>

          {/* Quick Stats Strip (Strictly single-language) */}
          <div className="pt-6 sm:pt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-3xl mx-auto">
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#0a1128]/90 border border-[#d4af37]/30 text-center">
              <span className="text-lg sm:text-2xl font-extrabold text-[#d4af37] block">66</span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {isTamil ? "புத்தகங்கள்" : "Books"}
              </span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#0a1128]/90 border border-[#d4af37]/30 text-center">
              <span className="text-lg sm:text-2xl font-extrabold text-[#d4af37] block">1,189</span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {isTamil ? "அதிகாரங்கள்" : "Chapters"}
              </span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#0a1128]/90 border border-[#d4af37]/30 text-center">
              <span className="text-lg sm:text-2xl font-extrabold text-[#d4af37] block">31,106</span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {isTamil ? "வசனங்கள்" : "Verses"}
              </span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#0a1128]/90 border border-[#d4af37]/30 text-center">
              <span className="text-lg sm:text-2xl font-extrabold text-[#d4af37] block">
                {isTamil ? "100%" : "100%"}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {isTamil ? "சரிபார்க்கப்பட்டது" : "Verified"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Verse of the Day Section */}
      <section className="py-8 sm:py-12 px-3.5 sm:px-6 lg:px-8 max-w-4xl mx-auto -mt-6 sm:-mt-8 relative z-20">
        {votd ? (
          <VerseOfTheDayCard book={votd.book} verse={votd.verse} />
        ) : (
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-lg text-center">
            <p className="text-xs sm:text-sm text-[#0a1128]/80">
              {isTamil ? "இன்றைய வசனம் ஏற்றுகிறது..." : "Verse of the Day is currently loading..."}
            </p>
            <Link
              href="/bible/GEN/1"
              className="mt-2 inline-block text-xs font-semibold text-[#8d6f1a] underline"
            >
              {isTamil ? "வேத வாசிப்பான் திற →" : "Open Bible Reader →"}
            </Link>
          </div>
        )}
      </section>

      {/* Navigation Feature Cards (Strictly single-language) */}
      <section className="py-8 sm:py-10 px-3.5 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-xl sm:text-3xl font-bold text-[#0a1128] tracking-tight">
            {isTamil ? "வேத ஆய்வு வசதிகள்" : "Explore Scripture & Study Tools"}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#0a1128]/70">
            {isTamil
              ? "ஆழமான வேத வாசிப்பு, கேள்விகள் மற்றும் தனிப்பட்ட சிந்தனைக்கு அர்ப்பணிக்கப்பட்ட வசதிகள்."
              : "Dedicated features designed for deep biblical reading, question inquiry, and personal reflection."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Link
            href="/bible/GEN/1"
            className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:shadow-md hover:border-[#d4af37] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-2xl sm:text-3xl">📖</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#f3ede0] text-[#8d6f1a]">
                  {isTamil ? "வாசிப்பான்" : "Reader"}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors">
                {isTamil ? "வேத வாசிப்பான்" : "Bible Reader"}
              </h3>
              <p className="text-xs text-[#0a1128]/70 mt-1.5 leading-relaxed">
                {isTamil
                  ? "பழைய மற்றும் புதிய ஏற்பாட்டின் 66 புத்தகங்களையும் அதிகாரம் வாரியாக எளிதாக வாசிக்கலாம்."
                  : "Read all 66 Old and New Testament books with chapter navigation, adjustable font sizes, and verse tools."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f3ede0] flex items-center justify-between text-xs font-semibold text-[#8d6f1a]">
              <span>{isTamil ? "ஆதியாகமம் 1 படிக்க" : "Read Genesis 1"}</span>
              <span>→</span>
            </div>
          </Link>

          <Link
            href="/assistant"
            className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/50 shadow-xs hover:shadow-md hover:border-[#d4af37] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-2xl sm:text-3xl">✨</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#0a1128] text-[#d4af37]">
                  {isTamil ? "AI உதவியாளர்" : "AI Assistant"}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors">
                {isTamil ? "AI வேத உதவியாளர்" : "AI Bible Assistant"}
              </h3>
              <p className="text-xs text-[#0a1128]/70 mt-1.5 leading-relaxed">
                {isTamil
                  ? "வேத நபர்கள், மறைமுக நிகழ்வுகள் அல்லது இறையியல் தலைப்புகளைக் கேளுங்கள். நேரடி விடைகளும் ஆதார வசனங்களும் கிடைக்கும்."
                  : "Ask natural-language questions, indirect descriptions, character inquiries, or theological topics with verified scripture references."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f3ede0] flex items-center justify-between text-xs font-semibold text-[#8d6f1a]">
              <span>{isTamil ? "வேதக் கேள்விகள் கேளுங்கள்" : "Ask Bible Questions"}</span>
              <span>→</span>
            </div>
          </Link>

          <Link
            href="/search"
            className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:shadow-md hover:border-[#d4af37] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-2xl sm:text-3xl">🔍</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#f3ede0] text-[#8d6f1a]">
                  {isTamil ? "தேடல்" : "Search"}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors">
                {isTamil ? "வேத தேடல்" : "Scripture Search"}
              </h3>
              <p className="text-xs text-[#0a1128]/70 mt-1.5 leading-relaxed">
                {isTamil
                  ? "வசன குறிப்பு அல்லது முக்கிய சொற்கள் மூலம் 31,106 வசனங்களில் உடனடியாக தேடலாம்."
                  : "Lookup verses by reference or search text by keywords across all 66 canonical books."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f3ede0] flex items-center justify-between text-xs font-semibold text-[#8d6f1a]">
              <span>{isTamil ? "வசனங்கள் தேடுக" : "Search Verses"}</span>
              <span>→</span>
            </div>
          </Link>

          <Link
            href="/study"
            className="group p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs hover:shadow-md hover:border-[#d4af37] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-2xl sm:text-3xl">📚</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#f3ede0] text-[#8d6f1a]">
                  {isTamil ? "படிப்பு" : "Study"}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors">
                {isTamil ? "தனிப்பட்ட படிப்பு" : "Personal Study"}
              </h3>
              <p className="text-xs text-[#0a1128]/70 mt-1.5 leading-relaxed">
                {isTamil
                  ? "சேமித்த புக்மார்க்குகள், வண்ணக் குறியீட்டு முன்னிலைப்படுத்தல்கள் மற்றும் வசனக் குறிப்புகளை ஒரே இடத்தில் பார்க்கலாம்."
                  : "Organize your study with saved bookmarks, multi-color verse highlighting, and personal study reflections."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f3ede0] flex items-center justify-between text-xs font-semibold text-[#8d6f1a]">
              <span>{isTamil ? "புக்மார்க்கள் & குறிப்புகள் காண்க" : "View Bookmarks & Notes"}</span>
              <span>→</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Dataset Attribution Footer Strip (Strict single-language) */}
      <section className="pb-14 sm:pb-16 px-3.5 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#f3ede0]/70 border border-[#d4af37]/30 text-center text-xs text-[#0a1128]/75 leading-relaxed">
          <span className="font-semibold text-[#0a1128]">
            {isTamil ? "உண்மையான வேத ஆதாரங்கள்:" : "Authentic Scripture Sources:"}
          </span>{" "}
          {isTamil
            ? "பரிசுத்த வேதாகமம் (CC-BY-SA, FreeBiblesIndia) • 31,106 வசனங்கள் Supabase-ல் சரிபார்க்கப்பட்டது."
            : "World English Bible (Public Domain, eBible.org) • 31,106 verses verified in Supabase."}
        </div>
      </section>
    </div>
  );
}
