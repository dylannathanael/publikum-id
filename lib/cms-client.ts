"use client";

import { createSupabaseBrowserClient } from "./supabase/client";
import { isSupabaseConfigured } from "./supabase/config";
import { MOCK_ARTICLES, MOCK_PROFILES } from "./mock-articles";
import type { Article, ArticleStatus, Profile, UserRole } from "./types";

const LOCAL_ARTICLES_KEY = "publikum_cms_articles_v1";
const LOCAL_PROFILES_KEY = "publikum_cms_profiles_v1";

function readLocalArticles(): Article[] {
  if (typeof window === "undefined") return [...MOCK_ARTICLES];
  try {
    const raw = window.localStorage.getItem(LOCAL_ARTICLES_KEY);
    if (!raw) return [...MOCK_ARTICLES];
    const parsed = JSON.parse(raw) as Article[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...MOCK_ARTICLES];
  } catch {
    return [...MOCK_ARTICLES];
  }
}

function writeLocalArticles(articles: Article[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_ARTICLES_KEY, JSON.stringify(articles));
  } catch {
    // Ignore storage quota errors
  }
}

function readLocalProfiles(): Profile[] {
  if (typeof window === "undefined") return [...MOCK_PROFILES];
  try {
    const raw = window.localStorage.getItem(LOCAL_PROFILES_KEY);
    if (!raw) return [...MOCK_PROFILES];
    const parsed = JSON.parse(raw) as Profile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...MOCK_PROFILES];
  } catch {
    return [...MOCK_PROFILES];
  }
}

function writeLocalProfiles(profiles: Profile[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCmsMode(): "supabase" | "local" {
  return isSupabaseConfigured() ? "supabase" : "local";
}

export async function cmsListArticles(): Promise<Article[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("articles")
        .select("*, author:profiles!author_id(*)")
        .order("updated_at", { ascending: false });
      if (!error && data) {
        return data as Article[];
      }
    }
  }
  return readLocalArticles();
}

export async function cmsPatchArticle(
  id: string,
  payload: {
    status?: ArticleStatus;
    is_breaking?: boolean;
    is_featured?: boolean;
  }
): Promise<{ article?: Article; error?: string }> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return { error: "Klien Supabase belum siap." };

    if (payload.is_breaking === true) {
      await supabase
        .from("articles")
        .update({ is_breaking: false })
        .neq("id", id);
    }

    const updateBody: Record<string, unknown> = { ...payload, updated_at: now };
    if (payload.status === "published") {
      updateBody.published_at = now;
    }

    const { data, error } = await supabase
      .from("articles")
      .update(updateBody)
      .eq("id", id)
      .select("*, author:profiles!author_id(*)")
      .single();

    if (error) return { error: error.message };
    return { article: data as Article };
  }

  // Local fallback
  const list = readLocalArticles();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return { error: "Artikel tidak ditemukan." };

  const updated: Article = {
    ...list[idx],
    ...payload,
    updated_at: now,
    published_at:
      payload.status === "published"
        ? list[idx].published_at || now
        : list[idx].published_at,
  };

  const next = list.map((item) => {
    if (item.id === id) return updated;
    if (payload.is_breaking === true) return { ...item, is_breaking: false };
    return item;
  });
  writeLocalArticles(next);
  return { article: updated };
}

export async function cmsSaveArticle(
  payload: Partial<Article> & { title: string; slug: string }
): Promise<{ article?: Article; error?: string }> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return { error: "Klien Supabase belum siap." };

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { error: "Sesi login berakhir. Silakan login ulang." };

    if (payload.is_breaking === true) {
      await supabase
        .from("articles")
        .update({ is_breaking: false })
        .neq("slug", payload.slug);
    }

    const row: Record<string, unknown> = {
      slug: payload.slug,
      title: payload.title,
      deck: payload.deck || "",
      rubric: payload.rubric || "NASIONAL",
      status: payload.status || "draft",
      is_breaking: Boolean(payload.is_breaking),
      is_featured: Boolean(payload.is_featured),
      cover_image_url: payload.cover_image_url || "",
      cover_image_caption: payload.cover_image_caption || "",
      cover_image_credit: payload.cover_image_credit || "",
      summary_points: payload.summary_points || [],
      timeline_events: payload.timeline_events || [],
      sources: payload.sources || [],
      content_markdown: payload.content_markdown || "",
      tags: payload.tags || [],
      updated_at: now,
    };

    if (payload.status === "published") {
      row.published_at = payload.published_at || now;
    }

    if (payload.id) {
      const { data, error } = await supabase
        .from("articles")
        .update(row)
        .eq("id", payload.id)
        .select("*, author:profiles!author_id(*)")
        .single();
      if (error) return { error: error.message };
      return { article: data as Article };
    }

    row.author_id = user.id;
    const { data, error } = await supabase
      .from("articles")
      .insert(row)
      .select("*, author:profiles!author_id(*)")
      .single();
    if (error) return { error: error.message };
    return { article: data as Article };
  }

  // Local fallback
  const list = readLocalArticles();
  const existingIdx = payload.id
    ? list.findIndex((a) => a.id === payload.id)
    : list.findIndex((a) => a.slug === payload.slug);

  const defaultAuthor = MOCK_PROFILES[0];
  const saved: Article = {
    ...(existingIdx >= 0 ? list[existingIdx] : {}),
    id: payload.id || (existingIdx >= 0 ? list[existingIdx].id : `art-local-${Date.now()}`),
    slug: payload.slug,
    title: payload.title,
    deck: payload.deck || "",
    rubric: payload.rubric || "NASIONAL",
    status: payload.status || "draft",
    is_breaking: Boolean(payload.is_breaking),
    is_featured: Boolean(payload.is_featured),
    cover_image_url: payload.cover_image_url || "/images/nataru-jakarta.jpg",
    cover_image_caption: payload.cover_image_caption || "",
    cover_image_credit: payload.cover_image_credit || "",
    summary_points: payload.summary_points || [],
    timeline_events: payload.timeline_events || [],
    sources: payload.sources || [],
    content_markdown: payload.content_markdown || "",
    tags: payload.tags || [],
    author_id: existingIdx >= 0 ? list[existingIdx].author_id : defaultAuthor.id,
    editor_id: defaultAuthor.id,
    author: existingIdx >= 0 ? list[existingIdx].author : defaultAuthor,
    editor: defaultAuthor,
    published_at:
      payload.status === "published"
        ? (existingIdx >= 0 && list[existingIdx].published_at) || now
        : existingIdx >= 0
        ? list[existingIdx].published_at
        : null,
    created_at: existingIdx >= 0 ? list[existingIdx].created_at : now,
    updated_at: now,
  };

  let next: Article[];
  if (existingIdx >= 0) {
    next = list.map((a, i) => (i === existingIdx ? saved : payload.is_breaking ? { ...a, is_breaking: false } : a));
  } else {
    next = [saved, ...list.map((a) => (payload.is_breaking ? { ...a, is_breaking: false } : a))];
  }
  writeLocalArticles(next);
  return { article: saved };
}

export async function cmsUploadMedia(
  file: File
): Promise<{ url?: string; storage?: "supabase" | "local"; error?: string }> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      const ext = (file.name.split(".").pop() || "webp").toLowerCase();
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `covers/${safeName}`;
      const { error } = await supabase.storage
        .from("news-media")
        .upload(path, file, { upsert: false, contentType: file.type || "image/webp" });
      if (error) return { error: error.message };
      const { data } = supabase.storage.from("news-media").getPublicUrl(path);
      return { url: data.publicUrl, storage: "supabase" };
    }
  }

  // Local fallback: convert compressed file to data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ url: String(reader.result || ""), storage: "local" });
    reader.onerror = () => resolve({ error: "Gagal membaca berkas gambar." });
    reader.readAsDataURL(file);
  });
}

export async function cmsUpdateProfileRole(
  id: string,
  role: UserRole
): Promise<{ profile?: Profile; error?: string }> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return { error: "Klien Supabase belum siap." };
    const { data, error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("id", id)
      .select("*")
      .single();
    if (error) return { error: error.message };
    return { profile: data as Profile };
  }

  const list = readLocalProfiles();
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return { error: "Profil tidak ditemukan." };
  const updated = { ...list[idx], role };
  list[idx] = updated;
  writeLocalProfiles(list);
  return { profile: updated };
}

export async function cmsCreateLocalProfile(input: {
  full_name: string;
  email: string;
  role: UserRole;
  bio?: string;
}): Promise<{ profile?: Profile; error?: string }> {
  if (isSupabaseConfigured()) {
    return {
      error:
        "Untuk menambah akun wartawan baru di produksi, buat user di Supabase Dashboard → Authentication → Users → Add user.",
    };
  }
  const list = readLocalProfiles();
  if (list.some((p) => p.email.toLowerCase() === input.email.toLowerCase())) {
    return { error: "Email tersebut sudah terdaftar." };
  }
  const created: Profile = {
    id: `prof-local-${Date.now()}`,
    full_name: input.full_name,
    email: input.email,
    avatar_url: "",
    role: input.role,
    bio: input.bio || "",
    created_at: new Date().toISOString(),
  };
  writeLocalProfiles([created, ...list]);
  return { profile: created };
}
