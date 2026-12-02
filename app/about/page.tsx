"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { language, mounted } = useLanguage();

  const isTamil = mounted && language === "ta";

  return (
    <div className="w-full pb-20">
      {/* Header Banner (Strict single-language) */}
      <section className="bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-md">
        <div className="max-w-4xl mx-auto text-center space-y-2.5 sm:space-y-3">
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#d4af37] uppercase bg-[#0a1128]/80 px-3 py-1 rounded-full border border-[#d4af37]/40">
            {isTamil ? "திட்டம் & தரவுகள்" : "Heritage & Architecture"}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {isTamil ? "உயிரூற்று பற்றி" : `About ${SITE_CONFIG.name}`}
          </h1>
          <p className="text-xs sm:text-base text-[#f3ede0]/80 max-w-2xl mx-auto px-2">
            {isTamil
              ? "உயிரூற்று — ஜீவனுள்ள வார்த்தையைக் கண்டடையுங்கள். வேத ஆராய்ச்சி, வாசிப்பு மற்றும் வேத சூழல் விசாரணைக்கான திறந்த தளம்."
              : "Wellspring — Discover the Living Word. A dedicated open platform for Scripture exploration, verse-by-verse reading, and contextual biblical inquiry."}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-8 sm:mt-10 space-y-8 sm:space-y-10">
        {/* Mission Statement */}
        <div className="p-5 sm:p-8 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs space-y-3.5 sm:space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#0a1128]">
            {isTamil ? "நோக்கம் & இறையியல் நேர்மை" : "Mission & Theological Integrity"}
          </h2>
          <p className="text-xs sm:text-sm text-[#0a1128]/80 leading-relaxed">
            {isTamil
              ? "உயிரூற்று, பக்தியுள்ள இறையியல் நம்பகத்தன்மை மற்றும் தொழில்நுட்ப நுணுக்கத்திற்கான அர்ப்பணிப்பின் அடிப்படையில் நிறுவப்பட்டுள்ளது. ஆங்கில மற்றும் தமிழ் வேத மரபுகளிலிருந்து அசல் நியமன தரவுத்தொகுப்புகளை இணைத்து, வேத மாணவர்கள், அறிஞர்கள் மற்றும் விசுவாசிகள் தேவனின் வார்த்தையை ஆராய இயலும்."
              : "Wellspring is founded on a commitment to reverent theological fidelity and technical precision. By harmonizing authentic canonical datasets from both the English and Tamil biblical traditions, the platform enables students of Scripture, scholars, and believers to explore the Word of God with exact verse-level synchronization."}
          </p>
          <p className="text-xs sm:text-sm text-[#0a1128]/80 leading-relaxed">
            {isTamil
              ? "செயற்கையான உரைகள், மாற்றப்பட்ட மொழிபெயர்ப்புகள் அல்லது ஊகமான இடைச்செருகல்கள் அனுமதிக்கப்படுவதில்லை. வாசிப்பான் மற்றும் தேடல் இயந்திரங்களில் காட்டப்படும் ஒவ்வொரு வசனமும் அங்கீகரிக்கப்பட்ட, வணிகமற்ற பொது டொமைன் மற்றும் கிரியேட்டிவ் காமன்ஸ் களஞ்சியங்களிலிருந்து பெறப்பட்டவை."
              : "No synthetic texts, altered translations, or speculative interpolations are permitted. Every verse rendered in the Reader and Search engines is sourced directly from authenticated, non-commercial public domain and creative commons repositories."}
          </p>
        </div>

        {/* Database & Parity Statistics */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0a1128] mb-3.5">
            {isTamil ? "சரிபார்க்கப்பட்ட தரவுத்தள விவரங்கள்" : "Verified Database Metrics"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#d4af37]/40 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-[#d4af37] block">66</span>
              <span className="text-xs font-bold text-[#0a1128]">
                {isTamil ? "நியமன புத்தகங்கள்" : "Canonical Books"}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#0a1128]/60 block">
                {isTamil ? "39 பழைய + 27 புதிய" : "39 OT + 27 NT"}
              </span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#d4af37]/40 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-[#d4af37] block">1,189</span>
              <span className="text-xs font-bold text-[#0a1128]">
                {isTamil ? "முழுமையான அதிகாரங்கள்" : "Complete Chapters"}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#0a1128]/60 block">
                {isTamil ? "ஆதியாகமம் முதல் வெளிப்படுத்தல் வரை" : "Genesis to Revelation"}
              </span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#d4af37]/40 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-[#d4af37] block">31,106</span>
              <span className="text-xs font-bold text-[#0a1128]">
                {isTamil ? "வசனங்கள்" : "Verses"}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#0a1128]/60 block">
                {isTamil ? "சரியான 1:1 சமநிலை" : "Exact 1:1 Parity"}
              </span>
            </div>
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#d4af37]/40 text-center">
              <span className="text-xl sm:text-2xl font-extrabold text-[#d4af37] block">100%</span>
              <span className="text-xs font-bold text-[#0a1128]">
                {isTamil ? "சரிபார்க்கப்பட்டது" : "Verified"}
              </span>
              <span className="text-[10px] sm:text-[11px] text-[#0a1128]/60 block">
                Supabase Relational
              </span>
            </div>
          </div>
        </div>

        {/* Dataset Attributions */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0a1128] mb-3.5">
            {isTamil ? "மூலத்தரவு உரிமங்கள்" : "Scripture Dataset Attributions"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#0a1128] text-sm sm:text-base">
                  {isTamil ? "உலக ஆங்கில வேதாகமம் (WEB)" : "World English Bible (WEB)"}
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold bg-green-100 text-green-800">
                  Public Domain
                </span>
              </div>
              <p className="text-xs text-[#0a1128]/75 leading-relaxed">
                {isTamil
                  ? "உலக ஆங்கில வேதாகமம் ஒரு நவீன, நேர்மையான மொழிபெயர்ப்பு ஆகும், இது அமெரிக்கன் ஸ்டாண்டர்ட் வெர்சன் (1901) மற்றும் கிரேக்க பெரும்பான்மை உரை அடிப்படையிலானது."
                  : "The World English Bible is a modern, literal translation in the public domain, based on the American Standard Version (1901) and the Greek Majority Text / Biblia Hebraica Stuttgartensia."}
              </p>
              <div className="pt-2 border-t border-[#f3ede0] text-[11px] text-[#0a1128]/60">
                {isTamil ? "ஆதாரம்:" : "Source:"} <span className="font-semibold text-[#0a1128]">eBible.org</span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#0a1128] text-sm sm:text-base">
                  {isTamil ? "பரிசுத்த வேதாகமம்" : "Tamil Bible"}
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold bg-blue-100 text-blue-800">
                  CC-BY-SA 4.0
                </span>
              </div>
              <p className="text-xs text-[#0a1128]/75 leading-relaxed">
                {isTamil
                  ? "66 முழுமையான USFM கோப்புகளிலிருந்து பாகுபடுத்தப்பட்ட நிலையான வரலாற்று தமிழ் வேதாகம பதிப்பு. அசல் தமிழ் எழுத்துவடிவம், நியமன வேத சொற்களஞ்சியம் மற்றும் கவிதை அமைப்புகளை பாதுகாக்கிறது."
                  : "The standard historical Tamil Bible version parsed from 66 complete USFM files. Preserves authentic Tamil orthography, standard biblical vocabulary, and poetic structures."}
              </p>
              <div className="pt-2 border-t border-[#f3ede0] text-[11px] text-[#0a1128]/60">
                {isTamil ? "ஆதாரம்:" : "Source:"} <span className="font-semibold text-[#0a1128]">FreeBiblesIndia / Wycliffe</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Architecture */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs space-y-3.5 sm:space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#0a1128]">
            {isTamil ? "தொழில்நுட்ப கட்டமைப்பு" : "Technology Stack & Architecture"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
            {[
              {
                title: "Next.js 16 (App Router)",
                desc: isTamil ? "React 19 சர்வர் கூறுகள்" : "React 19 Server Components",
              },
              {
                title: "TypeScript",
                desc: isTamil ? "கண்டிப்பான நியமன வகைகள்" : "Strict canonical types",
              },
              {
                title: "Tailwind CSS v4",
                desc: isTamil ? "நேவி, தங்கம் & ஐவரி தீம்" : "Royal Navy, Gold & Ivory Theme",
              },
              {
                title: "Supabase PostgreSQL",
                desc: isTamil ? "RLS + GIN குறியீட்டு" : "RLS + GIN Trigram Indexing",
              },
              {
                title: isTamil ? "தனிப்பட்ட படிப்பு இருப்பு" : "Personal Study Vault",
                desc: isTamil ? "உலாவி localStorage" : "Browser-persisted localStorage",
              },
              {
                title: isTamil ? "ஜெமினி AI உதவியாளர்" : "Gemini AI Assistant",
                desc: isTamil ? "வேத கேள்வி-பதில்" : "Intelligent Scripture Q&A",
              },
            ].map((item, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#faf7f0] border border-[#d4af37]/30">
                <span className="font-bold text-[#0a1128] block">{item.title}</span>
                <span className="text-[#0a1128]/70">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation CTA */}
        <div className="text-center pt-2 sm:pt-4">
          <Link
            href="/bible/GEN/1"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e8c76b] text-[#0a1128] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
          >
            <span>{isTamil ? "ஆதியாகமம் 1-ஐ படிக்கத் தொடங்குங்கள்" : "Begin Reading with Genesis 1"}</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
