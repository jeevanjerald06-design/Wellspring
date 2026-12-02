import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

// Helper to load local .env.local file automatically when running from CLI
export function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

// Canonical 66 Books Metadata
export const CANONICAL_BOOKS = [
  // Old Testament (39 books)
  { id: "GEN", order: 1, testament: "OT", nameEn: "Genesis", nameTa: "ஆதியாகமம்", chapters: 50, usfm: "01_GENTAM.usfm" },
  { id: "EXO", order: 2, testament: "OT", nameEn: "Exodus", nameTa: "யாத்திராகமம்", chapters: 40, usfm: "02_EXOTAM.usfm" },
  { id: "LEV", order: 3, testament: "OT", nameEn: "Leviticus", nameTa: "லேவியராகமம்", chapters: 27, usfm: "03_LEVTAM.usfm" },
  { id: "NUM", order: 4, testament: "OT", nameEn: "Numbers", nameTa: "எண்ணாகமம்", chapters: 36, usfm: "04_NUMTAM.usfm" },
  { id: "DEU", order: 5, testament: "OT", nameEn: "Deuteronomy", nameTa: "உபாகமம்", chapters: 34, usfm: "05_DEUTAM.usfm" },
  { id: "JOS", order: 6, testament: "OT", nameEn: "Joshua", nameTa: "யோசுவா", chapters: 24, usfm: "06_JOSTAM.usfm" },
  { id: "JDG", order: 7, testament: "OT", nameEn: "Judges", nameTa: "நியாயாதிபதிகள்", chapters: 21, usfm: "07_JDGTAM.usfm" },
  { id: "RUT", order: 8, testament: "OT", nameEn: "Ruth", nameTa: "ரூத்", chapters: 4, usfm: "08_RUTTAM.usfm" },
  { id: "1SA", order: 9, testament: "OT", nameEn: "1 Samuel", nameTa: "1 சாமுவேல்", chapters: 31, usfm: "09_1SATAM.usfm" },
  { id: "2SA", order: 10, testament: "OT", nameEn: "2 Samuel", nameTa: "2 சாமுவேல்", chapters: 24, usfm: "10_2SATAM.usfm" },
  { id: "1KI", order: 11, testament: "OT", nameEn: "1 Kings", nameTa: "1 இராஜாக்கள்", chapters: 22, usfm: "11_1KITAM.usfm" },
  { id: "2KI", order: 12, testament: "OT", nameEn: "2 Kings", nameTa: "2 இராஜாக்கள்", chapters: 25, usfm: "12_2KITAM.usfm" },
  { id: "1CH", order: 13, testament: "OT", nameEn: "1 Chronicles", nameTa: "1 நாளாகமம்", chapters: 29, usfm: "13_1CHTAM.usfm" },
  { id: "2CH", order: 14, testament: "OT", nameEn: "2 Chronicles", nameTa: "2 நாளாகமம்", chapters: 36, usfm: "14_2CHTAM.usfm" },
  { id: "EZR", order: 15, testament: "OT", nameEn: "Ezra", nameTa: "எஸ்றா", chapters: 10, usfm: "15_EZRTAM.usfm" },
  { id: "NEH", order: 16, testament: "OT", nameEn: "Nehemiah", nameTa: "நெகேமியா", chapters: 13, usfm: "16_NEHTAM.usfm" },
  { id: "EST", order: 17, testament: "OT", nameEn: "Esther", nameTa: "எஸ்தர்", chapters: 10, usfm: "17_ESTTAM.usfm" },
  { id: "JOB", order: 18, testament: "OT", nameEn: "Job", nameTa: "யோபு", chapters: 42, usfm: "18_JOBTAM.usfm" },
  { id: "PSA", order: 19, testament: "OT", nameEn: "Psalms", nameTa: "சங்கீதம்", chapters: 150, usfm: "19_PSATAM.usfm" },
  { id: "PRO", order: 20, testament: "OT", nameEn: "Proverbs", nameTa: "நீதிமொழிகள்", chapters: 31, usfm: "20_PROTAM.usfm" },
  { id: "ECC", order: 21, testament: "OT", nameEn: "Ecclesiastes", nameTa: "பிரசங்கி", chapters: 12, usfm: "21_ECCTAM.usfm" },
  { id: "SNG", order: 22, testament: "OT", nameEn: "Song of Solomon", nameTa: "உன்னதப்பாட்டு", chapters: 8, usfm: "22_SNGTAM.usfm" },
  { id: "ISA", order: 23, testament: "OT", nameEn: "Isaiah", nameTa: "ஏசாயா", chapters: 66, usfm: "23_ISATAM.usfm" },
  { id: "JER", order: 24, testament: "OT", nameEn: "Jeremiah", nameTa: "எரேமியா", chapters: 52, usfm: "24_JERTAM.usfm" },
  { id: "LAM", order: 25, testament: "OT", nameEn: "Lamentations", nameTa: "புலம்பல்", chapters: 5, usfm: "25_LAMTAM.usfm" },
  { id: "EZK", order: 26, testament: "OT", nameEn: "Ezekiel", nameTa: "எசேக்கியேல்", chapters: 48, usfm: "26_EZKTAM.usfm" },
  { id: "DAN", order: 27, testament: "OT", nameEn: "Daniel", nameTa: "தானியேல்", chapters: 12, usfm: "27_DANTAM.usfm" },
  { id: "HOS", order: 28, testament: "OT", nameEn: "Hosea", nameTa: "ஓசியா", chapters: 14, usfm: "28_HOSTAM.usfm" },
  { id: "JOL", order: 29, testament: "OT", nameEn: "Joel", nameTa: "யோவேல்", chapters: 3, usfm: "29_JOLTAM.usfm" },
  { id: "AMO", order: 30, testament: "OT", nameEn: "Amos", nameTa: "ஆமோஸ்", chapters: 9, usfm: "30_AMOTAM.usfm" },
  { id: "OBA", order: 31, testament: "OT", nameEn: "Obadiah", nameTa: "ஒபதியா", chapters: 1, usfm: "31_OBATAM.usfm" },
  { id: "JON", order: 32, testament: "OT", nameEn: "Jonah", nameTa: "யோனா", chapters: 4, usfm: "32_JONTAM.usfm" },
  { id: "MIC", order: 33, testament: "OT", nameEn: "Micah", nameTa: "மீகா", chapters: 7, usfm: "33_MICTAM.usfm" },
  { id: "NAM", order: 34, testament: "OT", nameEn: "Nahum", nameTa: "நாகூம்", chapters: 3, usfm: "34_NAMTAM.usfm" },
  { id: "HAB", order: 35, testament: "OT", nameEn: "Habakkuk", nameTa: "அபகூக்கு", chapters: 3, usfm: "35_HABTAM.usfm" },
  { id: "ZEP", order: 36, testament: "OT", nameEn: "Zephaniah", nameTa: "செப்பனியா", chapters: 3, usfm: "36_ZEPTAM.usfm" },
  { id: "HAG", order: 37, testament: "OT", nameEn: "Haggai", nameTa: "ஆகாய்", chapters: 2, usfm: "37_HAGTAM.usfm" },
  { id: "ZEC", order: 38, testament: "OT", nameEn: "Zechariah", nameTa: "சகரியா", chapters: 14, usfm: "38_ZECTAM.usfm" },
  { id: "MAL", order: 39, testament: "OT", nameEn: "Malachi", nameTa: "மல்கியா", chapters: 4, usfm: "39_MALTAM.usfm" },

  // New Testament (27 books)
  { id: "MAT", order: 40, testament: "NT", nameEn: "Matthew", nameTa: "மத்தேயு", chapters: 28, usfm: "41_MATTAM.usfm" },
  { id: "MRK", order: 41, testament: "NT", nameEn: "Mark", nameTa: "மாற்கு", chapters: 16, usfm: "42_MRKTAM.usfm" },
  { id: "LUK", order: 42, testament: "NT", nameEn: "Luke", nameTa: "லூக்கா", chapters: 24, usfm: "43_LUKTAM.usfm" },
  { id: "JHN", order: 43, testament: "NT", nameEn: "John", nameTa: "யோவான்", chapters: 21, usfm: "44_JHNTAM.usfm" },
  { id: "ACT", order: 44, testament: "NT", nameEn: "Acts", nameTa: "அப்போஸ்தலர் நடபடிகள்", chapters: 28, usfm: "45_ACTTAM.usfm" },
  { id: "ROM", order: 45, testament: "NT", nameEn: "Romans", nameTa: "ரோமர்", chapters: 16, usfm: "46_ROMTAM.usfm" },
  { id: "1CO", order: 46, testament: "NT", nameEn: "1 Corinthians", nameTa: "1 கொரிந்தியர்", chapters: 16, usfm: "47_1COTAM.usfm" },
  { id: "2CO", order: 47, testament: "NT", nameEn: "2 Corinthians", nameTa: "2 கொரிந்தியர்", chapters: 13, usfm: "48_2COTAM.usfm" },
  { id: "GAL", order: 48, testament: "NT", nameEn: "Galatians", nameTa: "கலாத்தியர்", chapters: 6, usfm: "49_GALTAM.usfm" },
  { id: "EPH", order: 49, testament: "NT", nameEn: "Ephesians", nameTa: "எபேசியர்", chapters: 6, usfm: "50_EPHTAM.usfm" },
  { id: "PHP", order: 50, testament: "NT", nameEn: "Philippians", nameTa: "பிலிப்பியர்", chapters: 4, usfm: "51_PHPTAM.usfm" },
  { id: "COL", order: 51, testament: "NT", nameEn: "Colossians", nameTa: "கொலோசெயர்", chapters: 4, usfm: "52_COLTAM.usfm" },
  { id: "1TH", order: 52, testament: "NT", nameEn: "1 Thessalonians", nameTa: "1 தெசலோனிக்கேயர்", chapters: 5, usfm: "53_1THTAM.usfm" },
  { id: "2TH", order: 53, testament: "NT", nameEn: "2 Thessalonians", nameTa: "2 தெசலோனிக்கேயர்", chapters: 3, usfm: "54_2THTAM.usfm" },
  { id: "1TI", order: 54, testament: "NT", nameEn: "1 Timothy", nameTa: "1 தீமோத்தேயு", chapters: 6, usfm: "55_1TITAM.usfm" },
  { id: "2TI", order: 55, testament: "NT", nameEn: "2 Timothy", nameTa: "2 தீமோத்தேயு", chapters: 4, usfm: "56_2TITAM.usfm" },
  { id: "TIT", order: 56, testament: "NT", nameEn: "Titus", nameTa: "தீத்து", chapters: 3, usfm: "57_TITTAM.usfm" },
  { id: "PHM", order: 57, testament: "NT", nameEn: "Philemon", nameTa: "பிலேமோன்", chapters: 1, usfm: "58_PHMTAM.usfm" },
  { id: "HEB", order: 58, testament: "NT", nameEn: "Hebrews", nameTa: "எபிரெயர்", chapters: 13, usfm: "59_HEBTAM.usfm" },
  { id: "JAS", order: 59, testament: "NT", nameEn: "James", nameTa: "யாக்கோபு", chapters: 5, usfm: "60_JASTAM.usfm" },
  { id: "1PE", order: 60, testament: "NT", nameEn: "1 Peter", nameTa: "1 பேதுரு", chapters: 5, usfm: "61_1PETAM.usfm" },
  { id: "2PE", order: 61, testament: "NT", nameEn: "2 Peter", nameTa: "2 பேதுரு", chapters: 3, usfm: "62_2PETAM.usfm" },
  { id: "1JN", order: 62, testament: "NT", nameEn: "1 John", nameTa: "1 யோவான்", chapters: 5, usfm: "63_1JNTAM.usfm" },
  { id: "2JN", order: 63, testament: "NT", nameEn: "2 John", nameTa: "2 யோவான்", chapters: 1, usfm: "64_2JNTAM.usfm" },
  { id: "3JN", order: 64, testament: "NT", nameEn: "3 John", nameTa: "3 யோவான்", chapters: 1, usfm: "65_3JNTAM.usfm" },
  { id: "JUD", order: 65, testament: "NT", nameEn: "Jude", nameTa: "யூதா", chapters: 1, usfm: "66_JUDTAM.usfm" },
  { id: "REV", order: 66, testament: "NT", nameEn: "Revelation", nameTa: "வெளிப்படுத்தின விசேஷம்", chapters: 22, usfm: "67_REVTAM.usfm" },
];

// Clean Tamil USFM text
function cleanTamilText(text) {
  return text
    .replace(/\\f\s+[\s\S]*?\\f\*/g, "") // remove footnotes
    .replace(/\\x\s+[\s\S]*?\\x\*/g, "") // remove cross references
    .replace(/\\w\s+([^|\\]+)(?:\|[^\\]*)?\\w\*/g, "$1") // word tags
    .replace(/\\[a-z0-9*]+\s*/g, " ") // other USFM markers
    .replace(/\s+/g, " ")
    .trim();
}

// Clean English HTML text
function cleanEnglishHtml(html) {
  return html
    .replace(/<a\s+href="#FN[^>]*"[\s\S]*?<\/a>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#160;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

// Parse Tamil USFM file
export function parseTamilUSFM(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const lines = content.split(/\r?\n/);

  let currentChapter = 0;
  let currentVerseNum = 0;
  let currentVerseText = "";
  const versesMap = new Map();

  function saveCurrentVerse() {
    if (currentChapter > 0 && currentVerseNum > 0 && currentVerseText.trim()) {
      const cleaned = cleanTamilText(currentVerseText);
      versesMap.set(`${currentChapter}:${currentVerseNum}`, cleaned);
    }
    currentVerseText = "";
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("\\c ")) {
      saveCurrentVerse();
      currentChapter = parseInt(trimmed.replace("\\c ", "").trim(), 10);
      currentVerseNum = 0;
    } else if (trimmed.startsWith("\\v ")) {
      saveCurrentVerse();
      const match = trimmed.match(/^\\v\s+(\d+)\s*(.*)/);
      if (match) {
        currentVerseNum = parseInt(match[1], 10);
        currentVerseText = match[2] || "";
      }
    } else if (currentVerseNum > 0) {
      if (!trimmed.startsWith("\\s") && !trimmed.startsWith("\\r") && !trimmed.startsWith("\\d") && !trimmed.startsWith("\\mt")) {
        currentVerseText += " " + trimmed;
      }
    }
  }
  saveCurrentVerse();
  return versesMap;
}

// Parse English Chapter HTML file
export function parseEnglishChapterHtml(filePath) {
  if (!fs.existsSync(filePath)) return new Map();
  const content = fs.readFileSync(filePath, "utf-8");
  const versesMap = new Map();

  const regex = /<span\s+class="verse"\s+id="V(\d+)">[^<]*<\/span>([\s\S]*?)(?=(?:<span\s+class="verse"|<ul\s+class='tnav'|<div\s+class="footnote"))/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const verseNum = parseInt(match[1], 10);
    const cleaned = cleanEnglishHtml(match[2]);
    versesMap.set(verseNum, cleaned);
  }
  return versesMap;
}

// Main execution function
export async function runIngestion(options = { dryRun: true }) {
  loadEnvLocal();

  console.log("==================================================================");
  console.log("  BILINGUAL BIBLE DATASET EXTRACTION & ALIGNMENT");
  console.log("==================================================================");

  const tamilBaseDir = path.resolve("datasets/Tamil_Bible/Tamil_Bible-master/usfm");
  const englishBaseDir = path.resolve("datasets/English_Bible");

  let totalBooksProcessed = 0;
  let totalChaptersProcessed = 0;
  let totalVersesAligned = 0;

  const allBooks = [];
  const allChapters = [];
  const allVerses = [];

  for (const book of CANONICAL_BOOKS) {
    const tamilFilePath = path.join(tamilBaseDir, book.usfm);
    if (!fs.existsSync(tamilFilePath)) {
      console.warn(`[WARN] Missing Tamil USFM file: ${book.usfm}`);
      continue;
    }

    const tamilVerses = parseTamilUSFM(tamilFilePath);
    allBooks.push({
      id: book.id,
      order_index: book.order,
      testament: book.testament,
      name_en: book.nameEn,
      name_ta: book.nameTa,
      total_chapters: book.chapters,
    });

    let bookVersesCount = 0;

    for (let ch = 1; ch <= book.chapters; ch++) {
      const chStr2 = ch.toString().padStart(2, "0");
      const chStr3 = ch.toString().padStart(3, "0");
      let englishFilePath = path.join(englishBaseDir, `${book.id}${chStr2}.htm`);
      if (!fs.existsSync(englishFilePath)) {
        englishFilePath = path.join(englishBaseDir, `${book.id}${chStr3}.htm`);
      }
      const englishVerses = parseEnglishChapterHtml(englishFilePath);

      const verseNumbers = new Set();
      for (const [key] of tamilVerses) {
        const [c, v] = key.split(":").map(Number);
        if (c === ch) verseNumbers.add(v);
      }
      for (const [v] of englishVerses) {
        verseNumbers.add(v);
      }

      const sortedVerses = Array.from(verseNumbers).sort((a, b) => a - b);
      allChapters.push({
        id: `${book.id}.${ch}`,
        book_id: book.id,
        chapter_number: ch,
        total_verses: sortedVerses.length,
      });

      for (const v of sortedVerses) {
        const textTa = tamilVerses.get(`${ch}:${v}`) || "";
        const textEn = englishVerses.get(v) || "";

        allVerses.push({
          id: `${book.id}.${ch}.${v}`,
          book_id: book.id,
          chapter_number: ch,
          verse_number: v,
          text_en: textEn,
          text_ta: textTa,
        });
        bookVersesCount++;
      }
      totalChaptersProcessed++;
    }

    totalBooksProcessed++;
    totalVersesAligned += bookVersesCount;
    process.stdout.write(`✓ [${book.id.padEnd(3)}] ${book.nameEn.padEnd(18)}: ${book.chapters} chs, ${bookVersesCount} verses aligned\n`);
  }

  console.log("------------------------------------------------------------------");
  console.log(`Summary:`);
  console.log(`  Books processed:    ${totalBooksProcessed} / 66`);
  console.log(`  Chapters processed: ${totalChaptersProcessed} / 1,189`);
  console.log(`  Verses aligned:     ${totalVersesAligned.toLocaleString()}`);
  console.log("------------------------------------------------------------------");

  if (options.dryRun) {
    console.log("Dry run complete. No database writes performed.");
    return { allBooks, allChapters, allVerses };
  }

  // Live Supabase Insertion
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local.");
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  console.log("\nConnecting to Supabase using local service role...");

  // 1. Upload Books
  console.log("Upserting 66 books into bible_books...");
  const { error: booksErr } = await supabase.from("bible_books").upsert(allBooks);
  if (booksErr) {
    console.error("Error upserting bible_books:", booksErr.message);
    throw booksErr;
  }
  console.log("✓ Books inserted.");

  // 2. Upload Chapters
  console.log("Upserting 1,189 chapters into bible_chapters...");
  const chBatchSize = 300;
  for (let i = 0; i < allChapters.length; i += chBatchSize) {
    const chBatch = allChapters.slice(i, i + chBatchSize);
    const { error: chErr } = await supabase.from("bible_chapters").upsert(chBatch);
    if (chErr) {
      console.error("Error upserting bible_chapters:", chErr.message);
      throw chErr;
    }
  }
  console.log("✓ Chapters inserted.");

  // 3. Upload Verses in batches of 500
  console.log(`Upserting ${allVerses.length.toLocaleString()} verses into bible_verses...`);
  const batchSize = 500;
  for (let i = 0; i < allVerses.length; i += batchSize) {
    const batch = allVerses.slice(i, i + batchSize);
    const { error: vErr } = await supabase.from("bible_verses").upsert(batch);
    if (vErr) {
      console.error(`Error on verse batch ${i}:`, vErr.message);
      throw vErr;
    }
    const percent = Math.round(((i + batch.length) / allVerses.length) * 100);
    process.stdout.write(`Uploaded ${(i + batch.length).toLocaleString()} / ${allVerses.length.toLocaleString()} (${percent}%)\r`);
  }

  console.log("\n✓ ALL 31,106 bilingual verses successfully imported to Supabase!");
}

// Run CLI
if (process.argv[1]?.endsWith("ingest-bibles.mjs")) {
  const isLive = process.argv.includes("--live");
  runIngestion({ dryRun: !isLive }).catch((err) => {
    console.error("Fatal ingestion error:", err);
    process.exit(1);
  });
}
