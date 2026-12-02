"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Bookmark, Highlight, HighlightColor, VerseNote } from "@/types/study";

interface StudyContextType {
  bookmarks: Bookmark[];
  highlights: Record<string, Highlight>; // key: verseId
  notes: VerseNote[];
  isBookmarked: (verseId: string) => boolean;
  toggleBookmark: (item: Omit<Bookmark, "createdAt">) => boolean; // returns true if now bookmarked
  getHighlight: (verseId: string) => Highlight | undefined;
  setHighlight: (item: Omit<Highlight, "createdAt">) => void;
  removeHighlight: (verseId: string) => void;
  getNote: (verseId: string) => VerseNote | undefined;
  saveNote: (item: Omit<VerseNote, "id" | "createdAt" | "updatedAt">) => void;
  deleteNote: (verseId: string) => void;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

const BOOKMARKS_STORAGE_KEY = "wellspring_bookmarks_v1";
const HIGHLIGHTS_STORAGE_KEY = "wellspring_highlights_v1";
const NOTES_STORAGE_KEY = "wellspring_notes_v1";

const LEGACY_BOOKMARKS_STORAGE_KEY = "bkh_bookmarks_v1";
const LEGACY_HIGHLIGHTS_STORAGE_KEY = "bkh_highlights_v1";
const LEGACY_NOTES_STORAGE_KEY = "bkh_notes_v1";

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [highlights, setHighlights] = useState<Record<string, Highlight>>({});
  const [notes, setNotes] = useState<VerseNote[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount (checks new wellspring keys with legacy fallback)
  useEffect(() => {
    try {
      const storedBookmarks =
        localStorage.getItem(BOOKMARKS_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_BOOKMARKS_STORAGE_KEY);
      if (storedBookmarks) setBookmarks(JSON.parse(storedBookmarks));

      const storedHighlights =
        localStorage.getItem(HIGHLIGHTS_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_HIGHLIGHTS_STORAGE_KEY);
      if (storedHighlights) setHighlights(JSON.parse(storedHighlights));

      const storedNotes =
        localStorage.getItem(NOTES_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_NOTES_STORAGE_KEY);
      if (storedNotes) setNotes(JSON.parse(storedNotes));
    } catch (err) {
      console.warn("Could not read study data from localStorage:", err);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save changes to localStorage (persists to both keys for backward-compatibility)
  useEffect(() => {
    if (!isInitialized) return;
    try {
      const data = JSON.stringify(bookmarks);
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, data);
      localStorage.setItem(LEGACY_BOOKMARKS_STORAGE_KEY, data);
    } catch (err) {
      console.warn("Failed saving bookmarks:", err);
    }
  }, [bookmarks, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      const data = JSON.stringify(highlights);
      localStorage.setItem(HIGHLIGHTS_STORAGE_KEY, data);
      localStorage.setItem(LEGACY_HIGHLIGHTS_STORAGE_KEY, data);
    } catch (err) {
      console.warn("Failed saving highlights:", err);
    }
  }, [highlights, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      const data = JSON.stringify(notes);
      localStorage.setItem(NOTES_STORAGE_KEY, data);
      localStorage.setItem(LEGACY_NOTES_STORAGE_KEY, data);
    } catch (err) {
      console.warn("Failed saving notes:", err);
    }
  }, [notes, isInitialized]);

  const isBookmarked = (verseId: string) => {
    return bookmarks.some((b) => b.id === verseId);
  };

  const toggleBookmark = (item: Omit<Bookmark, "createdAt">): boolean => {
    const exists = bookmarks.some((b) => b.id === item.id);
    if (exists) {
      setBookmarks((prev) => prev.filter((b) => b.id !== item.id));
      return false;
    } else {
      const newBookmark: Bookmark = {
        ...item,
        createdAt: new Date().toISOString(),
      };
      setBookmarks((prev) => [newBookmark, ...prev]);
      return true;
    }
  };

  const getHighlight = (verseId: string) => {
    return highlights[verseId];
  };

  const setHighlight = (item: Omit<Highlight, "createdAt">) => {
    setHighlights((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        createdAt: new Date().toISOString(),
      },
    }));
  };

  const removeHighlight = (verseId: string) => {
    setHighlights((prev) => {
      const copy = { ...prev };
      delete copy[verseId];
      return copy;
    });
  };

  const getNote = (verseId: string) => {
    return notes.find((n) => n.verseId === verseId);
  };

  const saveNote = (item: Omit<VerseNote, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    setNotes((prev) => {
      const existingIdx = prev.findIndex((n) => n.verseId === item.verseId);
      if (existingIdx !== -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          noteText: item.noteText,
          updatedAt: now,
        };
        return updated;
      } else {
        const newNote: VerseNote = {
          ...item,
          id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          createdAt: now,
          updatedAt: now,
        };
        return [newNote, ...prev];
      }
    });
  };

  const deleteNote = (verseId: string) => {
    setNotes((prev) => prev.filter((n) => n.verseId !== verseId));
  };

  return (
    <StudyContext.Provider
      value={{
        bookmarks,
        highlights,
        notes,
        isBookmarked,
        toggleBookmark,
        getHighlight,
        setHighlight,
        removeHighlight,
        getNote,
        saveNote,
        deleteNote,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error("useStudy must be used within a StudyProvider");
  }
  return context;
}

