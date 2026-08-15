-- Books table (mirrors the former PocketBase `books` collection)
CREATE TABLE public.books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  subtitle text,
  authors jsonb NOT NULL DEFAULT '[]' :: jsonb,
  description text,
  isbn text,
  open_library_key text,
  cover_path text,
  cover_url text,
  genre text,
  language text,
  publisher text,
  published_year text,
  page_count integer,
  location text,
  notes text,
  ownership text NOT NULL DEFAULT 'owned' CHECK (ownership IN ('owned', 'not-owned')),
  favorite boolean NOT NULL DEFAULT false,
  source text CHECK (source IN ('manual', 'openlibrary')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_books_title ON public.books (title);

CREATE INDEX idx_books_ownership ON public.books (ownership);

CREATE INDEX idx_books_created_at ON public.books (created_at DESC);

CREATE
OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER AS $ $ BEGIN NEW.updated_at = now();

RETURN NEW;

END;

$ $ LANGUAGE plpgsql;

CREATE TRIGGER books_updated_at BEFORE
UPDATE
  ON public.books FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Match the former PocketBase open collection rules (public read/write).
ALTER TABLE
  public.books ENABLE ROW LEVEL SECURITY;

CREATE POLICY "books_public_select" ON public.books FOR
SELECT
  USING (true);

CREATE POLICY "books_public_insert" ON public.books FOR
INSERT
  WITH CHECK (true);

CREATE POLICY "books_public_update" ON public.books FOR
UPDATE
  USING (true) WITH CHECK (true);

CREATE POLICY "books_public_delete" ON public.books FOR DELETE USING (true);

GRANT
SELECT
,
INSERT
,
UPDATE
,
  DELETE ON public.books TO authenticated;

GRANT USAGE,
SELECT
,
INSERT
,
UPDATE
,
  DELETE ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Cover image storage (replaces PocketBase `file` field)
INSERT INTO
  storage.buckets (id, name, public)
VALUES
  ('book-covers', 'book-covers', true) ON CONFLICT (id) DO NOTHING;

CREATE POLICY "book_covers_public_select" ON storage.objects FOR
SELECT
  USING (bucket_id = 'book-covers');

CREATE POLICY "book_covers_public_insert" ON storage.objects FOR
INSERT
  WITH CHECK (bucket_id = 'book-covers');

CREATE POLICY "book_covers_public_update" ON storage.objects FOR
UPDATE
  USING (bucket_id = 'book-covers') WITH CHECK (bucket_id = 'book-covers');

CREATE POLICY "book_covers_public_delete" ON storage.objects FOR DELETE USING (bucket_id = 'book-covers');

GRANT USAGE ON SCHEMA public TO authenticated;

GRANT USAGE ON SCHEMA storage TO authenticated;

GRANT
SELECT
,
INSERT
,
UPDATE
,
  DELETE ON TABLE public.books TO authenticated;

GRANT
SELECT
,
INSERT
,
UPDATE
,
  DELETE ON TABLE storage.objects TO authenticated;

GRANT
SELECT
,
INSERT
,
UPDATE
,
  DELETE ON TABLE storage.buckets TO authenticated;