"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BibleVerse, BibleBook } from "@/types/bible";
import { useLanguage } from "@/context/LanguageContext";

interface RetrievedScripture {
  book: BibleBook;
  chapterNumber: number;
  verses: BibleVerse[];
  referenceLabel: string;
}

interface Message {
  id: string;
  sender: "user" | "assistant";
  text?: string;
  directAnswer?: string;
  biblicalContext?: string;
  theologicalNotes?: string;
  references?: string[];
  retrievedScriptures?: RetrievedScripture[];
  confidence?: "high" | "moderate" | "uncertain";
  modelUsed?: string;
  warning?: string;
  timestamp: string;
}

const EXAMPLE_QUESTIONS = [
  {
    en: "Who denied Jesus three times?",
    ta: "இயேசுவை மூன்று முறை மறுதலித்தது யார்?",
    categoryEn: "Characters",
    categoryTa: "நபர்கள்",
  },
  {
    en: "Which king asked God for wisdom?",
    ta: "தேவனிடத்தில் ஞானத்தைக் கேட்ட ராஜா யார்?",
    categoryEn: "Old Testament",
    categoryTa: "பழைய ஏற்பாடு",
  },
  {
    en: "Who was swallowed by a great fish?",
    ta: "பெரிய மீனால் விழுங்கப்பட்டவர் யார்?",
    categoryEn: "Prophets",
    categoryTa: "தீர்க்கதரிசிகள்",
  },
  {
    en: "Who was Theudas and what happened to his followers?",
    ta: "தேயுதாஸ் என்பவன் யார், அவனுக்கும் அவனைச் சேர்ந்தவர்களுக்கும் என்ன நேரிட்டது?",
    categoryEn: "Acts",
    categoryTa: "அப்போஸ்தலர் நடபடிகள்",
  },
  {
    en: "What does the Bible teach about forgiveness?",
    ta: "மன்னிப்பைக் குறித்து வேதாகமம் என்ன போதிக்கிறது?",
    categoryEn: "Theology",
    categoryTa: "இறையியல்",
  },
  {
    en: "Where did Jesus perform His first miracle?",
    ta: "இயேசு தமது முதல் அற்புதத்தை எங்கே செய்தார்?",
    categoryEn: "Miracles",
    categoryTa: "அற்புதங்கள்",
  },
];

export default function AssistantPage() {
  const { language: uiLang, mounted } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputQuestion, setInputQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isTamil = mounted && uiLang === "ta";
  const answerLang = isTamil ? "ta" : "en";

  const askQuestion = async (queryText: string) => {
    const q = queryText.trim();
    if (!q || loading) return;

    setError(null);
    setInputQuestion("");

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, language: answerLang }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || (isTamil ? "வேத உதவியாளரை தொடர்பு கொள்ள முடியவில்லை." : "Failed to contact the Bible Assistant."));
      }

      const data = await res.json();

      const assistantMessage: Message = {
        id: `ai_${Date.now()}`,
        sender: "assistant",
        directAnswer: data.directAnswer,
        biblicalContext: data.biblicalContext,
        theologicalNotes: data.theologicalNotes,
        references: data.references,
        retrievedScriptures: data.retrievedScriptures,
        confidence: data.confidence,
        modelUsed: data.modelUsed,
        warning: data.warning,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: unknown) {
      console.error("AI Assistant error:", err);
      const msg = err instanceof Error ? err.message : (isTamil ? "வேத உதவியாளரை தொடர்பு கொள்ள முடியவில்லை." : "Failed to contact the Bible Assistant.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(inputQuestion);
  };

  const handleClearHistory = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="w-full pb-20">
      {/* Header Banner (Strict single-language) */}
      <section className="bg-gradient-to-b from-[#0a1128] via-[#0f1c3f] to-[#162a5b] text-[#fdfcf9] py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 border-b border-[#d4af37]/40 shadow-md">
        <div className="max-w-4xl mx-auto text-center space-y-2.5 sm:space-y-3">
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-[#d4af37] uppercase bg-[#0a1128]/80 px-3 py-1 rounded-full border border-[#d4af37]/40">
            {isTamil ? "வேத நுண்ணறிவு உதவியாளர்" : "Intelligent Scripture Assistant"}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {isTamil ? "AI வேத உதவியாளர்" : "AI Bible Assistant"}
          </h1>
          <p className="text-xs sm:text-sm text-[#f3ede0]/80 max-w-xl mx-auto px-2">
            {isTamil
              ? "வேத நபர்கள், நிகழ்வுகள், மறைமுக குறிப்புகள் அல்லது இறையியல் போதனைகள் பற்றி தமிழில் கேளுங்கள். விடைகள் 66 நியமன புத்தகங்களை அடிப்படையாகக் கொண்டவை."
              : "Ask any question about biblical characters, events, indirect clues, or theological teachings in English. Answers are grounded in the authentic 66 canonical books."}
          </p>
        </div>
      </section>

      {/* Control Bar (Strict single-language) */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-[#d4af37]/40 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs">
            <span className="font-semibold text-[#0a1128]/70">
              {isTamil ? "மொழி:" : "Language:"}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#0a1128] text-[#d4af37] font-bold text-xs">
              {isTamil ? "தமிழ்" : "English"}
            </span>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-xs text-[#0a1128]/60 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors self-end sm:self-auto min-h-[36px] cursor-pointer"
            >
              {isTamil ? "உரையாடல் அழி" : "Clear Chat"}
            </button>
          )}
        </div>
      </div>

      {/* Main Conversation Container */}
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 mt-5 sm:mt-6 space-y-5">
        {/* Empty State / Welcome Guide */}
        {messages.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#d4af37]/40 p-4 sm:p-7 md:p-8 shadow-xs space-y-5 sm:space-y-6">
            <div className="text-center space-y-1.5 sm:space-y-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-2xl bg-[#0a1128] text-[#d4af37] flex items-center justify-center text-xl sm:text-2xl font-bold shadow-md">
                ✝
              </div>
              <h2 className="text-base sm:text-xl font-bold text-[#0a1128]">
                {isTamil ? "மறைமுக கேள்விகள் & ஆழமான வேத கருத்துகளை புரிந்துகொள்ளுங்கள்" : "Understand Indirect Questions & Deep Biblical Concepts"}
              </h2>
              <p className="text-xs sm:text-sm text-[#0a1128]/70 max-w-lg mx-auto">
                {isTamil
                  ? "எளிய சொல் தேடலைப் போலல்லாமல், AI உதவியாளர் நீங்கள் விவரிப்பதை அடையாளம் கண்டு, சரியான வசனங்களை கண்டறிந்து, வேத சூழலை வழங்கும்."
                  : "Unlike simple keyword search, the AI Assistant recognizes who or what you are describing, finds the exact verses, and provides biblical context."}
              </p>
            </div>

            {/* Example Queries Grid (Strict single-language) */}
            <div className="space-y-2">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#8d6f1a] block">
                {isTamil ? "உடனடியாக முயற்சிக்க ஒரு எடுத்துக்காட்டு கேள்வியைத் தட்டவும்:" : "Tap an example question to try immediately:"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                {EXAMPLE_QUESTIONS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => askQuestion(isTamil ? item.ta : item.en)}
                    className="p-3 sm:p-3.5 rounded-xl bg-[#faf7f0] border border-[#d4af37]/35 text-left hover:border-[#d4af37] hover:bg-[#f3ede0] transition-all group min-h-[44px] cursor-pointer"
                  >
                    <span className="text-[10px] font-semibold uppercase text-[#8d6f1a] block mb-0.5">
                      {isTamil ? item.categoryTa : item.categoryEn}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-[#0a1128] group-hover:text-[#8d6f1a] transition-colors leading-snug">
                      {isTamil ? item.ta : item.en}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Message Thread */}
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-3.5">
            {msg.sender === "user" ? (
              <div className="flex justify-end">
                <div className="max-w-[85%] sm:max-w-2xl bg-[#0a1128] text-white p-3.5 sm:p-4 rounded-2xl rounded-tr-xs shadow-md border border-[#d4af37]/40 space-y-1">
                  <div className="flex items-center justify-between gap-4 text-[10px] sm:text-[11px] text-[#d4af37]">
                    <span className="font-semibold uppercase tracking-wider">
                      {isTamil ? "உங்கள் கேள்வி" : "Your Question"}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base font-medium break-words">{msg.text}</p>
                </div>
              </div>
            ) : (
              <div className="flex justify-start">
                <div className="w-full bg-white rounded-2xl p-4 sm:p-6 md:p-7 border border-[#d4af37]/50 shadow-md space-y-4 sm:space-y-5">
                  {/* Header Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#f3ede0]">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#0a1128] text-[#d4af37] flex items-center justify-center text-[11px] sm:text-xs font-bold">
                        ✝
                      </span>
                      <span className="text-xs font-bold text-[#0a1128]">
                        {isTamil ? "வேத AI உதவியாளர்" : "Biblical AI Assistant"}
                      </span>
                      {msg.modelUsed && (
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#f3ede0] text-[#8d6f1a] border border-[#d4af37]/30">
                          {msg.modelUsed}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] sm:text-[11px] text-[#0a1128]/50">{msg.timestamp}</span>
                  </div>

                  {/* Direct Answer Box */}
                  <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#faf7f0] to-[#f3ede0] border-l-4 border-[#d4af37] space-y-1">
                    <span className="text-[10px] uppercase font-bold text-[#8d6f1a] tracking-wider block">
                      {isTamil ? "நேரடி விடை" : "Direct Answer"}
                    </span>
                    <p className={`text-xs sm:text-base font-bold text-[#0a1128] leading-relaxed whitespace-pre-wrap break-words ${isTamil ? "font-tamil" : ""}`}>
                      {msg.directAnswer}
                    </p>
                  </div>

                  {/* Biblical Context */}
                  {msg.biblicalContext && (
                    <div className="space-y-1">
                      <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0a1128]/70">
                        {isTamil ? "வேத சூழல் & முக்கியத்துவம்" : "Biblical Context & Significance"}
                      </h4>
                      <p className={`text-xs sm:text-sm text-[#0a1128]/85 leading-relaxed whitespace-pre-wrap break-words ${isTamil ? "font-tamil" : ""}`}>
                        {msg.biblicalContext}
                      </p>
                    </div>
                  )}

                  {/* Theological Notes */}
                  {msg.theologicalNotes && (
                    <div className="p-3 sm:p-3.5 rounded-xl bg-[#0a1128]/5 border border-[#d4af37]/30 text-xs text-[#0a1128]/80 leading-relaxed space-y-1 break-words">
                      <span className="text-[10px] uppercase font-bold text-[#8d6f1a] block">
                        {isTamil ? "இறையியல் நுண்ணறிவு / சூழல் குறிப்பு:" : "Theological Insight / Contextual Note:"}
                      </span>
                      <p className={isTamil ? "font-tamil" : ""}>{msg.theologicalNotes}</p>
                    </div>
                  )}

                  {/* References Badges */}
                  {msg.references && msg.references.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8d6f1a] block">
                        {isTamil ? "வேத மேற்கோள்கள்:" : "Scripture Citations:"}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.references.map((ref, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-[#0a1128] text-[#d4af37] text-[11px] sm:text-xs font-bold"
                          >
                            📖 {ref}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Retrieved Verified Verses (Strict single-language) */}
                  {msg.retrievedScriptures && msg.retrievedScriptures.length > 0 && (
                    <div className="space-y-2.5 pt-3 border-t border-[#f3ede0]">
                      <div className="flex items-center justify-between flex-wrap gap-1">
                        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0a1128]">
                          {isTamil ? "தரவுத்தளத்திலிருந்து சரிபார்க்கப்பட்ட வேத வசனங்கள்" : "Verified Scripture from Database"}
                        </span>
                        <span className="text-[10px] sm:text-[11px] text-green-700 bg-green-50 px-2 py-0.5 rounded font-semibold">
                          {isTamil ? "✓ Supabase-ல் உறுதிப்படுத்தப்பட்டது" : "✓ Grounded in Supabase"}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {msg.retrievedScriptures.map((item, idx) => {
                          const displayBookName = isTamil ? item.book.nameTamil : item.book.nameEnglish;
                          return (
                            <div
                              key={idx}
                              className="p-3 sm:p-4 rounded-xl bg-[#faf7f0] border border-[#d4af37]/35 space-y-2"
                            >
                              <div className="flex items-center justify-between pb-1.5 border-b border-[#e9dec9] flex-wrap gap-1">
                                <span className="text-xs font-bold text-[#8d6f1a]">
                                  {displayBookName} {item.chapterNumber}
                                </span>
                                <Link
                                  href={`/bible/${item.book.id}/${item.chapterNumber}`}
                                  className="text-[11px] font-semibold text-[#0a1128] hover:text-[#d4af37] hover:underline"
                                >
                                  {isTamil ? "முழு அதிகாரம் படிக்க →" : "Read Full Chapter →"}
                                </Link>
                              </div>

                              {item.verses.map((v) => (
                                <div key={v.id} className="text-xs space-y-1 pt-1 break-words">
                                  <div className={`text-[#0a1128] leading-relaxed ${isTamil ? "font-tamil text-sm" : "font-serif"}`}>
                                    <strong className="text-[#8d6f1a] mr-1.5 font-bold">
                                      {v.verseNumber}.
                                    </strong>
                                    <span>{isTamil ? v.textTamil : v.textEnglish}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Warning Notice */}
                  {msg.warning && (
                    <div className="p-2.5 sm:p-3 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
                      ℹ️ {msg.warning}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Loading Spinner */}
        {loading && (
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#d4af37]/40 shadow-xs flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-[#d4af37] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs sm:text-sm font-semibold text-[#0a1128]">
              {isTamil ? "புனித வேதாகமத்தை ஆலோசித்து வசனங்களை பெறுகிறது..." : "Consulting Sacred Scripture & Retrieving Grounded Verses..."}
            </span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError(null)}
              className="text-red-900 font-bold ml-2 underline cursor-pointer"
            >
              {isTamil ? "தள்ளிவை" : "Dismiss"}
            </button>
          </div>
        )}
      </div>

      {/* Sticky Bottom Input Bar */}
      <div className="sticky bottom-0 bg-[#faf7f0]/95 backdrop-blur-md border-t border-[#d4af37]/40 py-3 sm:py-4 px-3.5 sm:px-6 lg:px-8 mt-6 z-30 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              placeholder={
                isTamil
                  ? "வேதாகமக் கேள்வியைக் கேளுங்கள்... (உதா: இயேசுவை மறுதலித்தது யார்?)"
                  : "Ask any Bible question... (e.g. Who denied Jesus three times?)"
              }
              className="flex-1 px-4 py-2.5 sm:py-3 rounded-xl border border-[#d4af37]/50 bg-white text-base sm:text-sm text-[#0a1128] placeholder:text-[#0a1128]/40 focus:outline-hidden focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputQuestion.trim()}
              className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#0a1128] text-[#d4af37] font-bold text-xs sm:text-sm hover:bg-[#162a5b] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center min-h-[44px] cursor-pointer shrink-0"
            >
              <span>{isTamil ? "கேளு" : "Ask"}</span>
              <span className="ml-1.5">↵</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
