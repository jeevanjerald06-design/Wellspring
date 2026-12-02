import { NextRequest, NextResponse } from "next/server";
import { getVersesByRange } from "@/lib/bible-service";
import { BibleVerse, BibleBook } from "@/types/bible";
import { CANONICAL_BOOKS } from "@/lib/books-data";

export const dynamic = "force-dynamic";

interface ScriptureLookup {
  bookId: string;
  chapter: number;
  startVerse: number;
  endVerse?: number;
}

interface RetrievedScripture {
  book: BibleBook;
  chapterNumber: number;
  verses: BibleVerse[];
  referenceLabel: string;
}

interface AIResponsePayload {
  directAnswer: string;
  biblicalContext: string;
  theologicalNotes?: string;
  references: string[];
  retrievedScriptures: RetrievedScripture[];
  confidence: "high" | "moderate" | "uncertain";
  language: "en" | "ta" | "bilingual";
  modelUsed?: string;
  source: "gemini-live" | "built-in-grounded";
  warning?: string;
}

// Active supported models with tested compatibility
const SUPPORTED_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
];

// Reference parser helper: parses strings like "Acts 5:36", "Matthew 26:69-75", "1 Kings 3:5-14"
function parseReferenceToLookup(refStr: string): ScriptureLookup | null {
  const cleaned = refStr.trim().replace(/^📖\s*/, "");
  const match = cleaned.match(/^([1-3]?\s*[A-Za-z\u0B80-\u0BFF]+)\s+(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) return null;

  const rawBook = match[1].toLowerCase().replace(/\s+/g, "");
  const chapter = parseInt(match[2], 10);
  const startVerse = parseInt(match[3], 10);
  const endVerse = match[4] ? parseInt(match[4], 10) : startVerse;

  const found = CANONICAL_BOOKS.find((b) => {
    const en = b.nameEn.toLowerCase().replace(/\s+/g, "");
    const ta = b.nameTa.toLowerCase().replace(/\s+/g, "");
    const id = b.id.toLowerCase();
    return (
      en === rawBook ||
      ta === rawBook ||
      id === rawBook ||
      en.startsWith(rawBook) ||
      ta.startsWith(rawBook)
    );
  });

  if (!found) return null;
  return { bookId: found.id, chapter, startVerse, endVerse };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = (body.question || "").trim();
    const language = (body.language || "en") as "en" | "ta" | "bilingual";

    if (!question) {
      return NextResponse.json(
        { error: "Question cannot be empty" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your-gemini-api-key" || apiKey.trim().length < 5) {
      return NextResponse.json(
        {
          directAnswer:
            language === "ta"
              ? "GEMINI_API_KEY .env.local கோப்பில் காணப்படவில்லை."
              : "GEMINI_API_KEY is missing or invalid in .env.local.",
          biblicalContext:
            language === "ta"
              ? "Google Gemini API சாவியைப் பெற https://aistudio.google.com சென்று, அதனை உங்கள் .env.local கோப்பில் `GEMINI_API_KEY=your_key` எனச் சேர்க்கவும்."
              : "Please ensure your Google Gemini API key is configured in .env.local as `GEMINI_API_KEY=...` to enable live Scripture intelligence.",
          references: [],
          retrievedScriptures: [],
          confidence: "uncertain",
          language,
          source: "built-in-grounded",
          warning: "GEMINI_API_KEY is not configured.",
        },
        { status: 200 }
      );
    }

    const langInstruction =
      language === "ta"
        ? "Respond entirely in pure, elegant Tamil (தமிழ்)."
        : language === "bilingual"
        ? "Provide the direct answer and biblical context in bilingual format (both English and Tamil)."
        : "Respond in clear, respectful, theological English.";

    const systemPrompt = `You are a reverent, theological Biblical Scholar and Assistant for Wellspring (உயிரூற்று).
You understand direct, indirect, descriptive, thematic, and character-based Bible inquiries (e.g., "Who denied Jesus three times?", "Which king asked for wisdom?", "Who was swallowed by a great fish?", "தேயுதாஸ் என்பவன் யார்?").

${langInstruction}

Strict Theological & Formatting Rules:
1. Provide a direct, factual answer identifying the specific persons, places, events, or teachings.
2. Provide rich biblical narrative context and background.
3. Distinguish canonical biblical text from non-biblical traditions, apocryphal accounts, or scholarly debates.
4. Identify exact Scripture references and canonical book codes (GEN, EXO, LEV, NUM, DEU, JOS, JDG, RUT, 1SA, 2SA, 1KI, 2KI, 1CH, 2CH, EZR, NEH, EST, JOB, PSA, PRO, ECC, SNG, ISA, JER, LAM, EZK, DAN, HOS, JOL, AMO, OBA, JON, MIC, NAM, HAB, ZEP, HAG, ZEC, MAL, MAT, MRK, LUK, JHN, ACT, ROM, 1CO, 2CO, GAL, EPH, PHP, COL, 1TH, 2TH, 1TI, 2TI, TIT, PHM, HEB, JAS, 1PE, 2PE, 1JN, 2JN, 3JN, JUD, REV).
5. Never invent or hallucinate references.
6. Provide up to 3 key Scripture lookups in 'scriptureLookups' with concise verse ranges (max 8 verses per lookup) so they can be retrieved from our authentic database.

You MUST respond strictly with a valid JSON object matching this schema:
{
  "directAnswer": "string",
  "biblicalContext": "string",
  "theologicalNotes": "string (optional doctrinal distinctions or historical context)",
  "references": ["string (e.g. 'Acts 5:36', 'Matthew 26:69-75')"],
  "scriptureLookups": [
    { "bookId": "ACT", "chapter": 5, "startVerse": 36, "endVerse": 36 }
  ],
  "confidence": "high" | "moderate" | "uncertain"
}`;

    const requestBody = {
      contents: [
        {
          role: "user",
          parts: [{ text: `Question: "${question}"` }],
        },
      ],
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    };

    let lastError: string | null = null;
    let successfulResult: any = null;
    let modelSuccessfullyUsed: string | null = null;

    // Try candidate models in order of priority and reliability
    for (const model of SUPPORTED_MODELS) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`;

        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        });

        if (response.ok) {
          const json = await response.json();
          const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            successfulResult = rawText;
            modelSuccessfullyUsed = model;
            break;
          }
        } else {
          const errText = await response.text();
          console.warn(`Model ${model} returned ${response.status}:`, errText);
          lastError = `${model} returned HTTP ${response.status}: ${errText}`;
        }
      } catch (err: any) {
        console.warn(`Fetch error for model ${model}:`, err.message);
        lastError = err.message;
      }
    }

    if (!successfulResult) {
      return NextResponse.json(
        {
          error: `Gemini API service is currently unavailable. Details: ${lastError || "All supported models returned error."}`,
        },
        { status: 502 }
      );
    }

    // Process and enrich JSON result with Supabase Scripture grounding
    return await processAndEnrichResult(successfulResult, language, modelSuccessfullyUsed || "gemini");
  } catch (error: any) {
    console.error("AI Assistant API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}

async function processAndEnrichResult(
  rawJsonString: string,
  language: "en" | "ta" | "bilingual",
  modelUsed: string
): Promise<NextResponse> {
  let parsed: any;
  try {
    parsed = JSON.parse(rawJsonString);
  } catch {
    const cleaned = rawJsonString.replace(/```json\s*/i, "").replace(/```\s*$/, "").trim();
    parsed = JSON.parse(cleaned);
  }

  // Handle references whether model returns string or array
  let references: string[] = [];
  if (Array.isArray(parsed.references)) {
    references = parsed.references;
  } else if (typeof parsed.references === "string" && parsed.references.trim()) {
    references = [parsed.references.trim()];
  }

  // Build lookups from scriptureLookups or parse from references
  const rawLookups: ScriptureLookup[] = Array.isArray(parsed.scriptureLookups)
    ? parsed.scriptureLookups.slice(0, 3)
    : [];

  const lookups: ScriptureLookup[] = [...rawLookups];

  // If no scriptureLookups provided, extract from references
  if (lookups.length === 0 && references.length > 0) {
    for (const ref of references) {
      const parsedLookup = parseReferenceToLookup(ref);
      if (parsedLookup) {
        lookups.push(parsedLookup);
        if (lookups.length >= 3) break;
      }
    }
  }

  const retrievedScriptures: RetrievedScripture[] = [];

  for (const lookup of lookups) {
    if (lookup.bookId && lookup.chapter && lookup.startVerse) {
      const endVerse = lookup.endVerse && lookup.endVerse >= lookup.startVerse
        ? lookup.endVerse
        : lookup.startVerse;

      const res = await getVersesByRange(
        lookup.bookId.toUpperCase(),
        lookup.chapter,
        lookup.startVerse,
        endVerse
      );

      if (res && res.verses.length > 0) {
        const bookName = language === "ta" ? res.book.nameTamil : res.book.nameEnglish;
        retrievedScriptures.push({
          book: res.book,
          chapterNumber: lookup.chapter,
          verses: res.verses,
          referenceLabel: `${bookName} ${lookup.chapter}:${lookup.startVerse}${
            endVerse !== lookup.startVerse ? `-${endVerse}` : ""
          }`,
        });
      }
    }
  }

  const payload: AIResponsePayload = {
    directAnswer: parsed.directAnswer || "No direct answer returned.",
    biblicalContext: parsed.biblicalContext || "",
    theologicalNotes: parsed.theologicalNotes,
    references,
    retrievedScriptures,
    confidence: parsed.confidence || "high",
    language,
    modelUsed,
    source: "gemini-live",
  };

  return NextResponse.json(payload);
}
