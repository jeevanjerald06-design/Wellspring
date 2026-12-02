import { notFound } from "next/navigation";
import { getChapterVerses, getBibleBooks } from "@/lib/bible-service";
import ReaderContainer from "./ReaderContainer";

export const dynamic = "force-dynamic";

interface BibleReaderPageProps {
  params: Promise<{
    book: string;
    chapter: string;
  }>;
}

export default async function BibleReaderPage({ params }: BibleReaderPageProps) {
  const { book, chapter } = await params;
  const chapterNumber = parseInt(chapter, 10);

  if (isNaN(chapterNumber) || chapterNumber < 1) {
    notFound();
  }

  const data = await getChapterVerses(book.toUpperCase(), chapterNumber);
  if (!data) {
    notFound();
  }

  const allBooks = await getBibleBooks();

  return (
    <ReaderContainer
      book={data.book}
      chapterNumber={chapterNumber}
      verses={data.verses}
      prevChapter={data.prevChapter}
      nextChapter={data.nextChapter}
      allBooks={allBooks}
    />
  );
}
