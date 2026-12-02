"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { language, mounted } = useLanguage();

  const isTamil = mounted && language === "ta";

  return (
    <footer className="bg-[#050b18] text-[#f3ede0] border-t border-[#d4af37]/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 sm:mb-10">
          {/* Platform Info (Strict single-language) */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4af37] to-[#b79227] text-[#0a1128] flex items-center justify-center font-bold text-base shadow-sm shrink-0">
                ✝
              </div>
              <div className="min-w-0">
                <span className="font-extrabold text-base sm:text-lg text-white tracking-tight truncate block">
                  {isTamil ? SITE_CONFIG.nameTamil : SITE_CONFIG.name}
                </span>
                <span className="block text-xs text-[#d4af37] font-medium truncate">
                  {isTamil ? SITE_CONFIG.taglineTamil : SITE_CONFIG.tagline}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#f3ede0]/75 max-w-md leading-relaxed">
              {isTamil
                ? "உயிரூற்று — ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள். 66 நியமன புத்தகங்களை உள்ளடக்கிய பரிசுத்த வேதாகம ஆய்வு தளம்."
                : "Wellspring — Discover the Living Word. A reverent Scripture study platform featuring the World English Bible (WEB) and Tamil Bible across all 66 canonical books."}
            </p>
          </div>

          {/* Quick Navigation (Strict single-language) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
              {isTamil ? "வழிசெலுத்தல்" : "Navigation"}
            </h3>
            <ul className="text-xs space-y-2 text-[#f3ede0]/80">
              <li>
                <Link href="/" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "முகப்பு" : "Home"}
                </Link>
              </li>
              <li>
                <Link href="/bible" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "வேத வாசிப்பான்" : "Bible Reader"}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "AI வேத உதவியாளர்" : "AI Bible Assistant"}
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "வேத தேடல்" : "Search Scripture"}
                </Link>
              </li>
              <li>
                <Link href="/study" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "தனிப்பட்ட படிப்பு" : "Personal Study"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#d4af37] transition-colors">
                  {isTamil ? "திட்டம் பற்றி" : "About Project"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Scripture Sources & Data (Strict single-language) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
              {isTamil ? "வேத ஆதாரங்கள்" : "Scripture Sources"}
            </h3>
            <ul className="text-xs space-y-1.5 text-[#f3ede0]/75">
              <li>
                {isTamil
                  ? "பரிசுத்த வேதாகமம் (Tamil Bible)"
                  : "World English Bible (Public Domain)"}
              </li>
              <li className="text-[11px] text-[#f3ede0]/60">
                {isTamil
                  ? "66 புத்தகங்கள் • 1,189 அதிகாரங்கள்"
                  : "66 Books • 1,189 Chapters"}
              </li>
              <li className="text-[11px] text-[#d4af37]">
                {isTamil
                  ? "31,106 வசனங்கள் சரிபார்க்கப்பட்டது"
                  : "31,106 Verses Verified"}
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated Prominent Attribution Section */}
        <div className="pt-6 sm:pt-8 border-t border-[#d4af37]/25 text-center space-y-2 px-2">
          {/* Subtle Decorative Divider */}
          <div className="flex items-center justify-center gap-3 text-[#d4af37]/50 mb-1">
            <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#d4af37]/40" />
            <span className="text-xs">✝</span>
            <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#d4af37]/40" />
          </div>

          {/* Prominent Name */}
          <div className="text-lg sm:text-xl font-bold tracking-wide text-white">
            <span className="bg-gradient-to-r from-[#faf7f0] via-[#f3ede0] to-[#d4af37] bg-clip-text text-transparent">
              Jeevan Jerald M
            </span>
          </div>

          {/* Church Name */}
          <div className="text-xs sm:text-sm font-medium text-[#d4af37] tracking-wide">
            New Jerusalem Church, Salem Branch
          </div>

          {/* Copyright Notice (Strict single-language) */}
          <div className="text-[11px] text-[#f3ede0]/60 tracking-wider pt-0.5">
            © {currentYear} • {isTamil ? "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." : "All Rights Reserved."}
          </div>
        </div>
      </div>
    </footer>
  );
}
