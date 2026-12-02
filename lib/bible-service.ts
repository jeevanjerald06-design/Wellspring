import { CANONICAL_BOOKS, CanonicalBookMeta } from "@/lib/books-data";
import { createServerClient } from "@/lib/supabase/server";
import { BibleBook, BibleVerse } from "@/types/bible";

// Curated list of beloved scripture references for Verse of the Day rotation
const DAILY_VERSES = [
  { bookId: "JHN", chapter: 3, verse: 16 },
  { bookId: "JER", chapter: 29, verse: 11 },
  { bookId: "PSA", chapter: 23, verse: 1 },
  { bookId: "PHP", chapter: 4, verse: 13 },
  { bookId: "PRO", chapter: 3, verse: 5 },
  { bookId: "ISA", chapter: 40, verse: 31 },
  { bookId: "ROM", chapter: 8, verse: 28 },
  { bookId: "MAT", chapter: 6, verse: 33 },
  { bookId: "PSA", chapter: 46, verse: 1 },
  { bookId: "JOS", chapter: 1, verse: 9 },
  { bookId: "2TI", chapter: 1, verse: 7 },
  { bookId: "PSA", chapter: 119, verse: 105 },
  { bookId: "HEB", chapter: 11, verse: 1 },
  { bookId: "GAL", chapter: 5, verse: 22 },
  { bookId: "EPH", chapter: 2, verse: 8 },
  { bookId: "ROM", chapter: 12, verse: 2 },
  { bookId: "1CO", chapter: 13, verse: 13 },
  { bookId: "PSA", chapter: 91, verse: 1 },
  { bookId: "MAT", chapter: 11, verse: 28 },
  { bookId: "REV", chapter: 21, verse: 4 },
];

export async function getBibleBooks(): Promise<BibleBook[]> {
  return CANONICAL_BOOKS.map((b) => ({
    id: b.id,
    order: b.order,
    testament: b.testament,
    nameEnglish: b.nameEn,
    nameTamil: b.nameTa,
    chaptersCount: b.chapters,
  }));
}

export async function getBibleBook(bookId: string): Promise<BibleBook | null> {
  const books = await getBibleBooks();
  const raw = bookId.trim().toLowerCase().replace(/\s+/g, "");
  return (
    books.find(
      (b) =>
        b.id.toLowerCase() === raw ||
        b.nameEnglish.toLowerCase().replace(/\s+/g, "") === raw ||
        b.nameTamil.toLowerCase().replace(/\s+/g, "") === raw ||
        b.nameEnglish.toLowerCase().startsWith(raw) ||
        b.nameTamil.toLowerCase().startsWith(raw)
    ) || null
  );
}

export async function getChapterVerses(
  bookId: string,
  chapterNumber: number
): Promise<{
  book: BibleBook;
  verses: BibleVerse[];
  prevChapter: { bookId: string; chapter: number } | null;
  nextChapter: { bookId: string; chapter: number } | null;
} | null> {
  const normBookId = bookId.toUpperCase();
  const bookIndex = CANONICAL_BOOKS.findIndex((b) => b.id === normBookId);
  if (bookIndex === -1) return null;

  const bookMeta = CANONICAL_BOOKS[bookIndex];
  if (chapterNumber < 1 || chapterNumber > bookMeta.chapters) {
    return null;
  }

  const book: BibleBook = {
    id: bookMeta.id,
    order: bookMeta.order,
    testament: bookMeta.testament,
    nameEnglish: bookMeta.nameEn,
    nameTamil: bookMeta.nameTa,
    chaptersCount: bookMeta.chapters,
  };

  // Calculate Previous Chapter
  let prevChapter: { bookId: string; chapter: number } | null = null;
  if (chapterNumber > 1) {
    prevChapter = { bookId: book.id, chapter: chapterNumber - 1 };
  } else if (bookIndex > 0) {
    const prevBook = CANONICAL_BOOKS[bookIndex - 1];
    prevChapter = { bookId: prevBook.id, chapter: prevBook.chapters };
  }

  // Calculate Next Chapter
  let nextChapter: { bookId: string; chapter: number } | null = null;
  if (chapterNumber < bookMeta.chapters) {
    nextChapter = { bookId: book.id, chapter: chapterNumber + 1 };
  } else if (bookIndex < CANONICAL_BOOKS.length - 1) {
    const nextBook = CANONICAL_BOOKS[bookIndex + 1];
    nextChapter = { bookId: nextBook.id, chapter: 1 };
  }

  // Query Supabase for verses
  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("bible_verses")
      .select("id, book_id, chapter_number, verse_number, text_en, text_ta")
      .eq("book_id", normBookId)
      .eq("chapter_number", chapterNumber)
      .order("verse_number", { ascending: true });

    if (!error && data && data.length > 0) {
      const verses: BibleVerse[] = data.map((row) => ({
        id: row.id,
        bookId: row.book_id,
        chapterNumber: row.chapter_number,
        verseNumber: row.verse_number,
        textEnglish: row.text_en,
        textTamil: row.text_ta,
      }));
      return { book, verses, prevChapter, nextChapter };
    }
  } catch (err) {
    console.warn("Error retrieving verses from Supabase:", err);
  }

  return { book, verses: [], prevChapter, nextChapter };
}

export async function getVerseOfTheDay(): Promise<{
  book: BibleBook;
  verse: BibleVerse;
} | null> {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const target = DAILY_VERSES[dayOfYear % DAILY_VERSES.length];

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("bible_verses")
      .select("id, book_id, chapter_number, verse_number, text_en, text_ta")
      .eq("book_id", target.bookId)
      .eq("chapter_number", target.chapter)
      .eq("verse_number", target.verse)
      .single();

    const book = await getBibleBook(target.bookId);
    if (!error && data && book) {
      return {
        book,
        verse: {
          id: data.id,
          bookId: data.book_id,
          chapterNumber: data.chapter_number,
          verseNumber: data.verse_number,
          textEnglish: data.text_en,
          textTamil: data.text_ta,
        },
      };
    }
  } catch (err) {
    console.warn("Could not fetch Verse of the Day from Supabase:", err);
  }

  return null;
}

export interface SearchResultItem {
  verse: BibleVerse;
  book: BibleBook;
}

// Reference matching helper: parses strings like "John 3:16", "JHN 3", "ஆதியாகமம் 1:1"
function parseBibleReference(query: string): {
  bookMeta: CanonicalBookMeta | null;
  chapter?: number;
  verse?: number;
} | null {
  const q = query.trim();

  // Pattern: [Book Name / Code] [Chapter]:[Verse] or [Book Name / Code] [Chapter]
  const match = q.match(/^([1-3]?\s*[A-Za-z\u0B80-\u0BFF]+)\s+(\d+)(?::(\d+))?$/);
  if (!match) return null;

  const rawBook = match[1].toLowerCase().replace(/\s+/g, "");
  const chapter = parseInt(match[2], 10);
  const verse = match[3] ? parseInt(match[3], 10) : undefined;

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
  return { bookMeta: found, chapter, verse };
}

export async function searchBible(
  query: string,
  options: {
    testament?: "ALL" | "OT" | "NT";
    bookId?: string;
    limit?: number;
  } = {}
): Promise<{
  results: SearchResultItem[];
  totalMatches: number;
  parsedReference?: string;
}> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { results: [], totalMatches: 0 };
  }

  const supabase = createServerClient();
  const limit = options.limit || 40;

  // 1. Check if user typed a direct Scripture Reference (e.g., "John 3:16" or "சங்கீதம் 23:1")
  const ref = parseBibleReference(trimmed);
  if (ref && ref.bookMeta) {
    const book = ref.bookMeta;
    let dbQuery = supabase
      .from("bible_verses")
      .select("id, book_id, chapter_number, verse_number, text_en, text_ta")
      .eq("book_id", book.id)
      .eq("chapter_number", ref.chapter);

    if (ref.verse) {
      dbQuery = dbQuery.eq("verse_number", ref.verse);
    }

    dbQuery = dbQuery.order("verse_number", { ascending: true }).limit(limit);

    const { data, error } = await dbQuery;
    if (!error && data && data.length > 0) {
      const bookObj: BibleBook = {
        id: book.id,
        order: book.order,
        testament: book.testament,
        nameEnglish: book.nameEn,
        nameTamil: book.nameTa,
        chaptersCount: book.chapters,
      };

      const results = data.map((v) => ({
        verse: {
          id: v.id,
          bookId: v.book_id,
          chapterNumber: v.chapter_number,
          verseNumber: v.verse_number,
          textEnglish: v.text_en,
          textTamil: v.text_ta,
        },
        book: bookObj,
      }));

      const refLabel = `${book.nameEn} ${ref.chapter}${ref.verse ? `:${ref.verse}` : ""} • ${book.nameTa} ${ref.chapter}${ref.verse ? `:${ref.verse}` : ""}`;
      return { results, totalMatches: results.length, parsedReference: refLabel };
    }
  }

  // 2. Full-Text / Keyword Search in English & Tamil
  let dbQuery = supabase
    .from("bible_verses")
    .select("id, book_id, chapter_number, verse_number, text_en, text_ta", { count: "exact" })
    .or(`text_en.ilike.%${trimmed}%,text_ta.ilike.%${trimmed}%`);

  if (options.bookId && options.bookId !== "ALL") {
    dbQuery = dbQuery.eq("book_id", options.bookId.toUpperCase());
  }

  // Handle testament filter
  if (options.testament && options.testament !== "ALL") {
    const validBooks = CANONICAL_BOOKS.filter(
      (b) => b.testament === options.testament
    ).map((b) => b.id);
    dbQuery = dbQuery.in("book_id", validBooks);
  }

  dbQuery = dbQuery.limit(limit);

  const { data, count, error } = await dbQuery;

  if (error || !data) {
    console.warn("Search error:", error?.message);
    return { results: [], totalMatches: 0 };
  }

  const booksMap = new Map(CANONICAL_BOOKS.map((b) => [b.id, b]));
  const results: SearchResultItem[] = data.map((v) => {
    const b = booksMap.get(v.book_id)!;
    return {
      verse: {
        id: v.id,
        bookId: v.book_id,
        chapterNumber: v.chapter_number,
        verseNumber: v.verse_number,
        textEnglish: v.text_en,
        textTamil: v.text_ta,
      },
      book: {
        id: b.id,
        order: b.order,
        testament: b.testament,
        nameEnglish: b.nameEn,
        nameTamil: b.nameTa,
        chaptersCount: b.chapters,
      },
    };
  });

  return { results, totalMatches: count || results.length };
}

export async function getVersesByRange(
  bookId: string,
  chapter: number,
  startVerse: number,
  endVerse?: number
): Promise<{ book: BibleBook; verses: BibleVerse[] } | null> {
  const book = await getBibleBook(bookId);
  if (!book) return null;

  try {
    const supabase = createServerClient();
    let query = supabase
      .from("bible_verses")
      .select("id, book_id, chapter_number, verse_number, text_en, text_ta")
      .eq("book_id", book.id)
      .eq("chapter_number", chapter)
      .gte("verse_number", startVerse);

    if (endVerse && endVerse >= startVerse) {
      query = query.lte("verse_number", endVerse);
    } else {
      query = query.lte("verse_number", startVerse);
    }

    const { data, error } = await query.order("verse_number", { ascending: true });
    if (!error && data && data.length > 0) {
      return {
        book,
        verses: data.map((v) => ({
          id: v.id,
          bookId: v.book_id,
          chapterNumber: v.chapter_number,
          verseNumber: v.verse_number,
          textEnglish: v.text_en,
          textTamil: v.text_ta,
        })),
      };
    }
  } catch (err) {
    console.warn("Error fetching verses by range:", err);
  }

  return null;
}
