export interface Bookmark {
  id: string; // e.g. "GEN.1.1"
  bookId: string;
  bookNameEn: string;
  bookNameTa: string;
  chapterNumber: number;
  verseNumber: number;
  textEnglish: string;
  textTamil: string;
  createdAt: string;
}

export type HighlightColor = "gold" | "emerald" | "amber" | "rose" | "sky";

export interface Highlight {
  id: string; // e.g. "GEN.1.1"
  bookId: string;
  bookNameEn: string;
  bookNameTa: string;
  chapterNumber: number;
  verseNumber: number;
  textEnglish: string;
  textTamil: string;
  color: HighlightColor;
  createdAt: string;
}

export interface VerseNote {
  id: string;
  verseId: string; // e.g. "GEN.1.1"
  bookId: string;
  bookNameEn: string;
  bookNameTa: string;
  chapterNumber: number;
  verseNumber: number;
  textEnglish: string;
  textTamil: string;
  noteText: string;
  createdAt: string;
  updatedAt: string;
}

