-- ============================================================================
-- PUBLIKUM (publikum.id) — Supabase PostgreSQL Schema & Row Level Security
-- ============================================================================
-- Jalankan file ini di Supabase SQL Editor untuk menyiapkan seluruh tabel,
-- enum, indeks, trigger, storage bucket, dan kebijakan RLS redaksi.

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Custom Types (Enums)
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('pemred', 'editor', 'wartawan');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE public.article_rubric AS ENUM (
    'NASIONAL',
    'KAPITAL',
    'KRONIK',
    'URBAN & TECH',
    'OPINI'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE public.article_status AS ENUM (
    'draft',
    'in_review',
    'published',
    'archived'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 3. Profiles Table (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  role public.user_role NOT NULL DEFAULT 'wartawan',
  bio TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Articles Table
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  deck TEXT NOT NULL DEFAULT '',
  rubric public.article_rubric NOT NULL DEFAULT 'NASIONAL',
  status public.article_status NOT NULL DEFAULT 'draft',
  is_breaking BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  cover_image_url TEXT NOT NULL DEFAULT '',
  cover_image_caption TEXT NOT NULL DEFAULT '',
  cover_image_credit TEXT NOT NULL DEFAULT '',
  summary_points JSONB NOT NULL DEFAULT '[]'::jsonb,
  timeline_events JSONB NOT NULL DEFAULT '[]'::jsonb,
  sources JSONB NOT NULL DEFAULT '[]'::jsonb,
  content_markdown TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT '{}'::text[],
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  editor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Editorial Standard Guard: wajib memiliki kredit foto sebelum terbit
  CONSTRAINT articles_published_requires_credit CHECK (
    status <> 'published'
    OR (char_length(trim(cover_image_credit)) > 0)
  )
);

-- 5. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_articles_status_published_at
  ON public.articles (status, published_at DESC NULLS LAST);

CREATE INDEX IF NOT EXISTS idx_articles_rubric_status
  ON public.articles (rubric, status, published_at DESC NULLS LAST);

CREATE INDEX IF NOT EXISTS idx_articles_author_id
  ON public.articles (author_id);

CREATE INDEX IF NOT EXISTS idx_articles_breaking
  ON public.articles (is_breaking) WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_articles_featured
  ON public.articles (is_featured) WHERE status = 'published';

CREATE INDEX IF NOT EXISTS idx_articles_tags_gin
  ON public.articles USING GIN (tags);

-- 6. Automatic updated_at & published_at Triggers
CREATE OR REPLACE FUNCTION public.handle_articles_timestamps()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  IF NEW.status = 'published' AND OLD.status IS DISTINCT FROM 'published' AND NEW.published_at IS NULL THEN
    NEW.published_at = NOW();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_articles_timestamps ON public.articles;
CREATE TRIGGER trg_articles_timestamps
  BEFORE UPDATE ON public.articles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_articles_timestamps();

-- Auto-create profile when a new Supabase Auth user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, avatar_url, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', ''),
    COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'wartawan')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 7. Helper Functions for RLS Role Checks
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_editor_or_pemred()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('editor', 'pemred')
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_pemred()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'pemred'
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 8. Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- 9. RLS Policies — PROFILES
-- Publik & pembaca dapat membaca profil penulis untuk byline artikel
DROP POLICY IF EXISTS "Public can view author profiles" ON public.profiles;
CREATE POLICY "Public can view author profiles"
  ON public.profiles FOR SELECT
  USING (true);

-- Pengguna dapat memperbarui bio/nama/avatar dirinya sendiri (tanpa mengubah role)
DROP POLICY IF EXISTS "Users can update own profile details" ON public.profiles;
CREATE POLICY "Users can update own profile details"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid()
    AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
  );

-- Hanya Pemred yang dapat mengubah role atau mengelola seluruh akun tim
DROP POLICY IF EXISTS "Pemred can manage all profiles" ON public.profiles;
CREATE POLICY "Pemred can manage all profiles"
  ON public.profiles FOR ALL
  TO authenticated
  USING (public.is_pemred())
  WITH CHECK (public.is_pemred());

-- 10. RLS Policies — ARTICLES
-- A. Publik hanya boleh SELECT artikel berstatus 'published'
DROP POLICY IF EXISTS "Public can read published articles" ON public.articles;
CREATE POLICY "Public can read published articles"
  ON public.articles FOR SELECT
  USING (status = 'published');

-- B. Wartawan dapat melihat draft & in_review miliknya sendiri
DROP POLICY IF EXISTS "Authors can read own articles" ON public.articles;
CREATE POLICY "Authors can read own articles"
  ON public.articles FOR SELECT
  TO authenticated
  USING (author_id = auth.uid());

-- C. Editor dan Pemred dapat melihat seluruh artikel (semua status)
DROP POLICY IF EXISTS "Editors and Pemred can read all articles" ON public.articles;
CREATE POLICY "Editors and Pemred can read all articles"
  ON public.articles FOR SELECT
  TO authenticated
  USING (public.is_editor_or_pemred());

-- D. Wartawan dapat INSERT artikel baru miliknya sendiri (termasuk published), tanpa bisa set breaking/featured
DROP POLICY IF EXISTS "Wartawan can insert own drafts or review" ON public.articles;
CREATE POLICY "Wartawan can insert own drafts or review"
  ON public.articles FOR INSERT
  TO authenticated
  WITH CHECK (
    author_id = auth.uid()
    AND (
      public.is_editor_or_pemred()
      OR (is_breaking = FALSE AND is_featured = FALSE)
    )
  );

-- E. Wartawan hanya dapat UPDATE artikel miliknya sendiri (tidak bisa ubah breaking/featured atau berita orang lain)
DROP POLICY IF EXISTS "Wartawan can update own draft or review articles" ON public.articles;
CREATE POLICY "Wartawan can update own draft or review articles"
  ON public.articles FOR UPDATE
  TO authenticated
  USING (
    author_id = auth.uid()
  )
  WITH CHECK (
    author_id = auth.uid()
    AND is_breaking = FALSE
    AND is_featured = FALSE
  );

-- F. Editor & Pemred dapat UPDATE semua artikel, termasuk breaking, featured, dan archive
DROP POLICY IF EXISTS "Editors and Pemred can update all articles" ON public.articles;
CREATE POLICY "Editors and Pemred can update all articles"
  ON public.articles FOR UPDATE
  TO authenticated
  USING (public.is_editor_or_pemred())
  WITH CHECK (public.is_editor_or_pemred());

-- G. Penghapusan artikel: Pemred/Editor atau penulis hanya untuk berita miliknya sendiri
DROP POLICY IF EXISTS "Delete draft or editor override" ON public.articles;
CREATE POLICY "Delete draft or editor override"
  ON public.articles FOR DELETE
  TO authenticated
  USING (
    public.is_editor_or_pemred()
    OR author_id = auth.uid()
  );

-- 11. Storage Bucket: news-media (Public Read, Owner-Only Modify/Delete)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'news-media',
  'news-media',
  true,
  10485760, -- 10 MB max per journalistic photo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read access for news-media" ON storage.objects;
CREATE POLICY "Public read access for news-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'news-media');

DROP POLICY IF EXISTS "Authenticated journalists can upload news-media" ON storage.objects;
CREATE POLICY "Authenticated journalists can upload news-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'news-media' AND owner = auth.uid());

DROP POLICY IF EXISTS "Authenticated journalists can update news-media" ON storage.objects;
CREATE POLICY "Authenticated journalists can update news-media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'news-media'
    AND (owner = auth.uid() OR public.is_editor_or_pemred())
  );

DROP POLICY IF EXISTS "Editors and Pemred can delete news-media" ON storage.objects;
CREATE POLICY "Editors and Pemred can delete news-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'news-media'
    AND (owner = auth.uid() OR public.is_editor_or_pemred())
  );
