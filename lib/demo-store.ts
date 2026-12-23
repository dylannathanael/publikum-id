import fs from "fs";
import { MOCK_ARTICLES, MOCK_PROFILES } from "./mock-articles";
import { Article, Profile, UserRole } from "./types";

interface DemoDatabase {
  articles: Article[];
  profiles: Profile[];
}

const DEMO_DB_PATH = "/tmp/publikum-demo-db-v1.json";

const globalForDemo = globalThis as unknown as {
  __publikumDemoDb?: DemoDatabase;
};

function cloneSeed(): DemoDatabase {
  return {
    articles: JSON.parse(JSON.stringify(MOCK_ARTICLES)) as Article[],
    profiles: JSON.parse(JSON.stringify(MOCK_PROFILES)) as Profile[],
  };
}

function loadDemoDb(): DemoDatabase {
  if (globalForDemo.__publikumDemoDb) {
    return globalForDemo.__publikumDemoDb;
  }

  try {
    if (fs.existsSync(DEMO_DB_PATH)) {
      const raw = fs.readFileSync(DEMO_DB_PATH, "utf-8");
      const parsed = JSON.parse(raw) as DemoDatabase;
      if (Array.isArray(parsed.articles) && Array.isArray(parsed.profiles)) {
        globalForDemo.__publikumDemoDb = parsed;
        return parsed;
      }
    }
  } catch {
    // Ignore disk read error and fall back to fresh seed
  }

  const seeded = cloneSeed();
  globalForDemo.__publikumDemoDb = seeded;
  return seeded;
}

function persistDemoDb(db: DemoDatabase): void {
  globalForDemo.__publikumDemoDb = db;
  try {
    fs.writeFileSync(DEMO_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Graceful no-op on read-only filesystems
  }
}

export function getDemoProfiles(): Profile[] {
  return loadDemoDb().profiles;
}

export function getDemoProfileById(id: string): Profile | null {
  return loadDemoDb().profiles.find((p) => p.id === id) ?? null;
}

export function getDemoProfileByRole(role: UserRole): Profile {
  const profiles = loadDemoDb().profiles;
  return profiles.find((p) => p.role === role) ?? profiles[0];
}

export function addDemoProfile(input: {
  full_name: string;
  email: string;
  role: UserRole;
  bio?: string;
}): Profile {
  const db = loadDemoDb();
  const existing = db.profiles.find(
    (p) => p.email.toLowerCase() === input.email.toLowerCase()
  );
  if (existing) {
    throw new Error("Email anggota redaksi sudah terdaftar.");
  }
  const newProfile: Profile = {
    id: `prof-${Date.now()}`,
    full_name: input.full_name.trim(),
    email: input.email.trim().toLowerCase(),
    avatar_url:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    role: input.role,
    bio: input.bio?.trim() || "Anggota Redaksi PUBLIKUM.",
    created_at: new Date().toISOString(),
  };
  db.profiles = [newProfile, ...db.profiles];
  persistDemoDb(db);
  return newProfile;
}

export function updateDemoProfileRole(id: string, role: UserRole): Profile | null {
  const db = loadDemoDb();
  const idx = db.profiles.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.profiles[idx] = { ...db.profiles[idx], role };
  // Sync embedded author objects on articles
  db.articles = db.articles.map((art) => ({
    ...art,
    author: art.author_id === id ? db.profiles[idx] : art.author,
    editor: art.editor_id === id ? db.profiles[idx] : art.editor,
  }));
  persistDemoDb(db);
  return db.profiles[idx];
}

export function getDemoArticles(): Article[] {
  const db = loadDemoDb();
  return [...db.articles].sort((a, b) => {
    const timeA = new Date(a.published_at || a.updated_at).getTime();
    const timeB = new Date(b.published_at || b.updated_at).getTime();
    return timeB - timeA;
  });
}

export function getDemoArticleById(id: string): Article | null {
  return loadDemoDb().articles.find((a) => a.id === id) ?? null;
}

export function getDemoArticleBySlug(slug: string): Article | null {
  return loadDemoDb().articles.find((a) => a.slug === slug) ?? null;
}

export function upsertDemoArticle(
  payload: Partial<Article> & { id?: string },
  actor: Profile
): Article {
  const db = loadDemoDb();
  const now = new Date().toISOString();

  if (payload.id) {
    const idx = db.articles.findIndex((a) => a.id === payload.id);
    if (idx !== -1) {
      const existing = db.articles[idx];
      const nextStatus = payload.status ?? existing.status;

      // Enforce editorial photo credit rule on publish
      const nextCredit =
        payload.cover_image_credit !== undefined
          ? payload.cover_image_credit
          : existing.cover_image_credit;
      if (nextStatus === "published" && !nextCredit.trim()) {
        throw new Error(
          "Kredit Foto wajib diisi sebelum artikel dapat diterbitkan."
        );
      }

      // If setting is_breaking true, clear previous breaking for crisp single headline ticker
      if (payload.is_breaking === true) {
        db.articles = db.articles.map((a) =>
          a.id === existing.id ? a : { ...a, is_breaking: false }
        );
      }

      const updated: Article = {
        ...existing,
        ...payload,
        status: nextStatus,
        editor_id:
          nextStatus === "published" && (actor.role === "editor" || actor.role === "pemred")
            ? actor.id
            : existing.editor_id,
        editor:
          nextStatus === "published" && (actor.role === "editor" || actor.role === "pemred")
            ? actor
            : existing.editor,
        published_at:
          nextStatus === "published"
            ? existing.published_at || now
            : existing.published_at,
        updated_at: now,
      };
      db.articles[idx] = updated;
      persistDemoDb(db);
      return updated;
    }
  }

  const status = payload.status ?? "draft";
  const credit = payload.cover_image_credit ?? "";
  if (status === "published" && !credit.trim()) {
    throw new Error("Kredit Foto wajib diisi sebelum artikel dapat diterbitkan.");
  }

  if (payload.is_breaking === true) {
    db.articles = db.articles.map((a) => ({ ...a, is_breaking: false }));
  }

  const baseSlug = (payload.slug || `artikel-${Date.now()}`).trim();
  const slugTaken = db.articles.some((a) => a.slug === baseSlug);
  const finalSlug = slugTaken ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const created: Article = {
    id: `art-${Date.now()}`,
    slug: finalSlug,
    title: payload.title || "Tanpa Judul",
    deck: payload.deck || "",
    rubric: payload.rubric || "NASIONAL",
    status,
    is_breaking: Boolean(payload.is_breaking),
    is_featured: Boolean(payload.is_featured),
    cover_image_url:
      payload.cover_image_url ||
      "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1600&q=85",
    cover_image_caption: payload.cover_image_caption || "",
    cover_image_credit: credit,
    summary_points:
      payload.summary_points && payload.summary_points.length > 0
        ? payload.summary_points
        : ["", "", ""],
    timeline_events: payload.timeline_events || [],
    content_markdown: payload.content_markdown || "",
    tags: payload.tags || [],
    author_id: actor.id,
    editor_id:
      status === "published" && (actor.role === "editor" || actor.role === "pemred")
        ? actor.id
        : null,
    author: actor,
    editor:
      status === "published" && (actor.role === "editor" || actor.role === "pemred")
        ? actor
        : null,
    published_at: status === "published" ? now : null,
    created_at: now,
    updated_at: now,
  };

  db.articles = [created, ...db.articles];
  persistDemoDb(db);
  return created;
}

export function deleteDemoArticle(id: string): boolean {
  const db = loadDemoDb();
  const before = db.articles.length;
  db.articles = db.articles.filter((a) => a.id !== id);
  if (db.articles.length !== before) {
    persistDemoDb(db);
    return true;
  }
  return false;
}
