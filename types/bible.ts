export type SupportedLanguage = 'en' | 'ta';

export type BibleTestament = 'OT' | 'NT';

export interface BibleBook {
  id: string; // e.g. "GEN"
  order: number; // 1 to 66
  testament: BibleTestament;
  nameEnglish: string;
  nameTamil: string;
  chaptersCount: number;
}

export interface BibleVerse {
  id: string;
  bookId: string;
  chapterNumber: number;
  verseNumber: number;
  textEnglish: string;
  textTamil: string;
}

export interface SearchFilter {
  bookId?: string;
  testament?: BibleTestament;
  query: string;
  language: SupportedLanguage;
}

