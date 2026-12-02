"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getBibleBooks } from "@/lib/bible-service";
import { BibleBook } from "@/types/bible";
import { useLanguage } from "@/context/LanguageContext";

export default function BibleIndexPage() {
  const { language, mounted } = useLanguage();
  const [books, setBooks] = useState<BibleBook[]>([]);

  const isTamil = mounted && language === "ta";

  useEffect(() => {
    getBibleBooks().then(setBooks);
  }, []);

  const otBooks = books.filter((b) => b.testament === "OT");
  const ntBooks = books.filter((b) => b.testament === "NT");

  return (
    <div className="w-full pb-20">
      {/* Header Banner (Strict single-language) */}
      <section className="bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-md">
        <div className="max-w-6xl mx-auto text-center space-y-3">
          <span className="text-xs font-semibold tracking-wider text-[#d4af37] uppercase bg-[#0a1128]/80 px-3 py-1 rounded-full border border-[#d4af37]/40">
            {isTamil ? "நியமன வேதாகமம் • 66 புத்தகங்கள்" : "Canonical Scriptures • 66 Books"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {isTamil ? "பரிசுத்த வேதாகமம்" : "Holy Bible"}
          </h1>
          <p className="text-sm text-[#f3ede0]/80 max-w-xl mx-auto">
            {isTamil
              ? "பழைய ஏற்பாடு அல்லது புதிய ஏற்பாட்டிலிருந்து எந்த புத்தகத்தையும் தேர்ந்தெடுத்து வாசிக்கத் தொடங்குங்கள்."
              : "Select any book from the Old Testament or New Testament to begin reading."}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {books.length === 0 ? (
          <div className="py-20 text-center text-[#0a1128]/60 text-sm">
            {isTamil ? "புத்தகங்கள் ஏற்றுகிறது..." : "Loading scripture books..."}
          </div>
        ) : (
          <>
            {/* Old Testament */}
            <div>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#d4af37]/40">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0a1128]">
                  {isTamil ? "பழைய ஏற்பாடு" : "Old Testament"}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f3ede0] text-[#8d6f1a] border border-[#d4af37]/40">
                  {isTamil ? "39 புத்தகங்கள்" : "39 Books"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {otBooks.map((b) => (
                  <Link
                    key={b.id}
                    href={`/bible/${b.id}/1`}
                    className="group p-3.5 rounded-xl bg-white border border-[#d4af37]/35 shadow-xs hover:shadow-md hover:border-[#d4af37] hover:bg-[#faf7f0] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#0a1128]/60 font-semibold mb-1">
                        <span className="font-mono text-[#d4af37] font-bold">{b.order}</span>
                        <span className="text-[#8d6f1a]">
                          {b.chaptersCount} {isTamil ? "அதி" : "chs"}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors leading-snug">
                        {isTamil ? b.nameTamil : b.nameEnglish}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2 border-t border-[#f3ede0] text-[11px] font-semibold text-[#8d6f1a] flex items-center justify-between">
                      <span>{isTamil ? "அதி 1 படிக்க" : "Read Ch 1"}</span>
                      <span>→</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* New Testament */}
            <div>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#d4af37]/40">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0a1128]">
                  {isTamil ? "புதிய ஏற்பாடு" : "New Testament"}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f3ede0] text-[#8d6f1a] border border-[#d4af37]/40">
                  {isTamil ? "27 புத்தகங்கள்" : "27 Books"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {ntBooks.map((b) => (
                  <Link
                    key={b.id}
                    href={`/bible/${b.id}/1`}
                    className="group p-3.5 rounded-xl bg-white border border-[#d4af37]/35 shadow-xs hover:shadow-md hover:border-[#d4af37] hover:bg-[#faf7f0] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#0a1128]/60 font-semibold mb-1">
                        <span className="font-mono text-[#d4af37] font-bold">{b.order}</span>
                        <span className="text-[#8d6f1a]">
                          {b.chaptersCount} {isTamil ? "அதி" : "chs"}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors leading-snug">
                        {isTamil ? b.nameTamil : b.nameEnglish}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2 border-t border-[#f3ede0] text-[11px] font-semibold text-[#8d6f1a] flex items-center justify-between">
                      <span>{isTamil ? "அதி 1 படிக்க" : "Read Ch 1"}</span>
                      <span>→</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
