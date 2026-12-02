-- ==============================================================================
-- Wellspring (உயிரூற்று): Supabase PostgreSQL Schema
-- Supports 66 Books, 1,189 Chapters, ~31,106 Verses in English (WEB) & Tamil
-- ==============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ------------------------------------------------------------------------------
-- 1. Table: bible_books
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bible_books (
    id VARCHAR(10) PRIMARY KEY,              -- Standard 3-letter code: GEN, EXO, MAT, REV, etc.
    order_index INT NOT NULL UNIQUE,         -- Canonical order: 1 to 66
    testament VARCHAR(2) NOT NULL CHECK (testament IN ('OT', 'NT')),
    name_en VARCHAR(100) NOT NULL,           -- Genesis
    name_ta VARCHAR(100) NOT NULL,           -- ஆதியாகமம்
    total_chapters INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 2. Table: bible_chapters
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bible_chapters (
    id VARCHAR(20) PRIMARY KEY,              -- e.g. "GEN.1", "JHN.3"
    book_id VARCHAR(10) NOT NULL REFERENCES public.bible_books(id) ON DELETE CASCADE,
    chapter_number INT NOT NULL,
    total_verses INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_book_chapter UNIQUE (book_id, chapter_number)
);

-- ------------------------------------------------------------------------------
-- 3. Table: bible_verses (Core Bilingual Scripture Table)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bible_verses (
    id VARCHAR(30) PRIMARY KEY,              -- e.g. "GEN.1.1", "JHN.3.16"
    book_id VARCHAR(10) NOT NULL REFERENCES public.bible_books(id) ON DELETE CASCADE,
    chapter_number INT NOT NULL,
    verse_number INT NOT NULL,
    text_en TEXT NOT NULL,                   -- World English Bible (WEB)
    text_ta TEXT NOT NULL,                   -- Tamil Bible (பரிசுத்த வேதாகமம்)
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_book_chapter_verse UNIQUE (book_id, chapter_number, verse_number)
);

-- ------------------------------------------------------------------------------
-- 4. Performance & Full-Text Search Indexes
-- ------------------------------------------------------------------------------
-- Fast coordinate lookups for reading and chapter pagination
CREATE INDEX IF NOT EXISTS idx_bible_verses_coords 
    ON public.bible_verses (book_id, chapter_number, verse_number);

CREATE INDEX IF NOT EXISTS idx_bible_chapters_lookup 
    ON public.bible_chapters (book_id, chapter_number);

-- English full-text search index using English text search dictionary
CREATE INDEX IF NOT EXISTS idx_bible_verses_fts_en 
    ON public.bible_verses USING GIN (to_tsvector('english', text_en));

-- Tamil trigram index for fast wildcard / substring / phonetic search
CREATE INDEX IF NOT EXISTS idx_bible_verses_trgm_ta 
    ON public.bible_verses USING GIN (text_ta gin_trgm_ops);

-- English trigram index for partial word / typo-tolerant search
CREATE INDEX IF NOT EXISTS idx_bible_verses_trgm_en 
    ON public.bible_verses USING GIN (text_en gin_trgm_ops);

-- ------------------------------------------------------------------------------
-- 5. Row-Level Security (RLS) Policies
-- ------------------------------------------------------------------------------
ALTER TABLE public.bible_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bible_verses ENABLE ROW LEVEL SECURITY;

-- Idempotent read access policies (Drop first, then create)
DROP POLICY IF EXISTS "Allow public read access to bible_books" ON public.bible_books;
CREATE POLICY "Allow public read access to bible_books" 
    ON public.bible_books FOR SELECT 
    USING (true);

DROP POLICY IF EXISTS "Allow public read access to bible_chapters" ON public.bible_chapters;
CREATE POLICY "Allow public read access to bible_chapters" 
    ON public.bible_chapters FOR SELECT 
    USING (true);

DROP POLICY IF EXISTS "Allow public read access to bible_verses" ON public.bible_verses;
CREATE POLICY "Allow public read access to bible_verses" 
    ON public.bible_verses FOR SELECT 
    USING (true);

-- Idempotent write access policies (Service role only for ETL/import)
DROP POLICY IF EXISTS "Allow service role full access to bible_books" ON public.bible_books;
CREATE POLICY "Allow service role full access to bible_books" 
    ON public.bible_books FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow service role full access to bible_chapters" ON public.bible_chapters;
CREATE POLICY "Allow service role full access to bible_chapters" 
    ON public.bible_chapters FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow service role full access to bible_verses" ON public.bible_verses;
CREATE POLICY "Allow service role full access to bible_verses" 
    ON public.bible_verses FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 6. Table Grants (Required by PostgreSQL for role-based access)
-- ------------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL ON TABLE public.bible_books TO service_role;
GRANT ALL ON TABLE public.bible_chapters TO service_role;
GRANT ALL ON TABLE public.bible_verses TO service_role;

GRANT SELECT ON TABLE public.bible_books TO anon, authenticated;
GRANT SELECT ON TABLE public.bible_chapters TO anon, authenticated;
GRANT SELECT ON TABLE public.bible_verses TO anon, authenticated;
