#!/usr/bin/env node
/**
 * PUBLIKUM Direct Supabase Batch Publisher
 * Reads `tmp/daily-batch.json` (max 10 articles), authenticates via Supabase Auth
 * (`WARTAWAN_EMAIL` / `WARTAWAN_PASSWORD`), uploads photos to `news-media` bucket,
 * inserts rows into `public.articles`, updates `scripts/posted-history.json`, and cleans temp files.
 *
 * Usage:
 *   node scripts/post-batch-supabase.mjs
 *   node scripts/post-batch-supabase.mjs --dry-run
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { loadEnvFiles } from "./lib/env.mjs";

loadEnvFiles();

const BATCH_PATH = path.join(process.cwd(), "tmp", "daily-batch.json");
const PHOTOS_DIR = path.join(process.cwd(), "tmp", "photos");
const HISTORY_PATH = path.join(process.cwd(), "scripts", "posted-history.json");
const STORAGE_BUCKET = "news-media";
const MAX_BATCH_SIZE = 10;

const VALID_RUBRICS = new Set([
  "NASIONAL",
  "KAPITAL",
  "KRONIK",
  "URBAN & TECH",
  "OPINI",
]);
const VALID_STATUSES = new Set(["draft", "in_review", "published", "archived"]);

const DRY_RUN = process.argv.includes("--dry-run");
const TARGET_STATUS = VALID_STATUSES.has(process.env.AUTO_PUBLISH_STATUS)
  ? process.env.AUTO_PUBLISH_STATUS
  : "in_review";

const RLS_HINT_SQL = `
-- Jalankan SQL ini di Supabase SQL Editor bila role 'wartawan' diblokir saat insert status 'published':
DROP POLICY IF EXISTS "Wartawan can insert own drafts or review" ON public.articles;
CREATE POLICY "Wartawan can insert own drafts or review"
  ON public.articles FOR INSERT
  TO authenticated
  WITH CHECK (
    author_id = auth.uid()
    AND (public.is_editor_or_pemred() OR (is_breaking = FALSE AND is_featured = FALSE))
  );
`.trim();

function loadHistory() {
  try {
    if (!fs.existsSync(HISTORY_PATH)) return [];
    const data = JSON.parse(fs.readFileSync(HISTORY_PATH, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveHistory(entries) {
  fs.mkdirSync(path.dirname(HISTORY_PATH), { recursive: true });
  fs.writeFileSync(HISTORY_PATH, JSON.stringify(entries, null, 2) + "\n", "utf8");
}

function normalizeSources(item) {
  const rawList = Array.isArray(item.sources) && item.sources.length > 0
    ? item.sources
    : Array.isArray(item.source_urls)
    ? item.source_urls
    : [];

  return rawList
    .map((entry) => {
      if (typeof entry === "string" && entry.trim().startsWith("http")) {
        try {
          const host = new URL(entry.trim()).hostname.replace(/^www\./, "");
          return { label: host, url: entry.trim() };
        } catch {
          return null;
        }
      }
      if (entry && typeof entry === "object" && String(entry.url || "").startsWith("http")) {
        return {
          label: String(entry.label || new URL(entry.url).hostname.replace(/^www\./, "")).trim(),
          url: String(entry.url).trim(),
        };
      }
      return null;
    })
    .filter(Boolean);
}

function validateItem(item, existingSlugs, batchSlugs) {
  const errors = [];
  const slug = String(item.slug || "").trim();
  const title = String(item.title || "").trim();
  const rubric = String(item.rubric || "").trim().toUpperCase();
  const credit = String(item.cover_image_credit || "").trim();
  const summaryPoints = Array.isArray(item.summary_points)
    ? item.summary_points.map((s) => String(s || "").trim()).filter(Boolean)
    : [];
  const sources = normalizeSources(item);

  if (!slug) errors.push("missing slug");
  else if (existingSlugs.has(slug)) errors.push(`duplicate slug (already in DB/history): ${slug}`);
  else if (batchSlugs.has(slug)) errors.push(`duplicate slug within batch: ${slug}`);

  if (!title) errors.push("missing title");
  if (!VALID_RUBRICS.has(rubric)) errors.push(`invalid rubric: "${rubric}"`);
  if (!credit) errors.push("missing cover_image_credit");
  if (summaryPoints.length < 3) {
    errors.push(`summary_points must have at least 3 non-empty items (got ${summaryPoints.length})`);
  }
  if (sources.length === 0) errors.push("missing source_urls (at least 1 valid URL required)");
  if (!String(item.content_markdown || "").trim()) errors.push("missing content_markdown");

  return { valid: errors.length === 0, errors, slug, title, rubric, credit, summaryPoints, sources };
}

function detectMime(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".avif") return "image/avif";
  return "image/jpeg";
}

function mapToArticleRow(item, validated, authorId, coverImageUrl, status) {
  return {
    slug: validated.slug,
    title: validated.title,
    deck: String(item.deck || "").trim(),
    rubric: validated.rubric,
    status,
    is_breaking: false,
    is_featured: false,
    summary_points: validated.summaryPoints.slice(0, 3),
    timeline_events:
      validated.rubric === "KRONIK" && Array.isArray(item.timeline_events)
        ? item.timeline_events
        : [],
    sources: validated.sources,
    content_markdown: String(item.content_markdown || "").trim(),
    tags: Array.isArray(item.tags)
      ? item.tags.map((t) => String(t || "").trim()).filter(Boolean)
      : [],
    cover_image_url: coverImageUrl || String(item.cover_image_url || "").trim(),
    cover_image_caption: String(item.cover_image_caption || "").trim(),
    cover_image_credit: validated.credit,
    author_id: authorId,
    published_at:
      status === "published" ? item.published_at || new Date().toISOString() : null,
  };
}

async function main() {
  if (!fs.existsSync(BATCH_PATH)) {
    console.error(`Batch file not found: ${BATCH_PATH}`);
    process.exit(1);
  }

  let rawBatch;
  try {
    rawBatch = JSON.parse(fs.readFileSync(BATCH_PATH, "utf8"));
  } catch (err) {
    console.error(`Invalid JSON in ${BATCH_PATH}: ${err.message}`);
    process.exit(1);
  }

  if (!Array.isArray(rawBatch) || rawBatch.length === 0) {
    console.error(`Expected non-empty JSON array in ${BATCH_PATH}.`);
    process.exit(1);
  }

  const batch = rawBatch.slice(0, MAX_BATCH_SIZE);
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  const email = (process.env.WARTAWAN_EMAIL || "").trim();
  const password = (process.env.WARTAWAN_PASSWORD || "").trim();

  const isUrlReal = Boolean(
    supabaseUrl &&
      supabaseUrl.startsWith("http") &&
      !supabaseUrl.includes("your-project-ref")
  );
  const isKeyReal = Boolean(
    supabaseAnonKey && !supabaseAnonKey.includes("your-supabase-anon-key")
  );

  let supabase = null;
  let authorId = "dry-run-author-uuid";

  console.log(
    `[post-batch] Mode: ${DRY_RUN ? "DRY-RUN (no uploads/inserts)" : "LIVE"} | Target status: ${TARGET_STATUS} | Items: ${batch.length}`
  );
  console.log(
    `[post-batch] Env check: URL=${isUrlReal ? "OK" : "MISSING/INVALID"} | ANON_KEY=${isKeyReal ? "OK" : "MISSING"} | WARTAWAN_EMAIL=${email ? "SET" : "MISSING"} | WARTAWAN_PASSWORD=${password ? "SET" : "MISSING"}`
  );

  if (isUrlReal && isKeyReal) {
    supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    if (email && password && !DRY_RUN) {
      const { data: authData, error: authErr } =
        await supabase.auth.signInWithPassword({ email, password });
      if (authErr || !authData.user) {
        console.error(`[post-batch] Auth failed: ${authErr?.message || "No user returned"}`);
        process.exit(1);
      }
      authorId = authData.user.id;
      console.log(`[post-batch] Authenticated as ${authData.user.email} (${authorId})`);
    } else if (!DRY_RUN) {
      console.error("[post-batch] Missing WARTAWAN_EMAIL or WARTAWAN_PASSWORD in environment/.env.local.");
      process.exit(1);
    }
  } else if (!DRY_RUN) {
    console.error("[post-batch] Missing valid NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    process.exit(1);
  }

  // Load known slugs from history + Supabase (when configured)
  const history = loadHistory();
  const existingSlugs = new Set(history.map((h) => h.slug).filter(Boolean));
  if (supabase) {
    try {
      const { data: rows } = await supabase
        .from("articles")
        .select("slug")
        .in("slug", batch.map((b) => String(b.slug || "").trim()).filter(Boolean));
      for (const r of rows || []) existingSlugs.add(r.slug);
    } catch {
      // Ignore slug check error during dry-run
    }
  }

  const batchSlugs = new Set();
  const summary = [];
  const uploadedFiles = [];

  for (const item of batch) {
    const validated = validateItem(item, existingSlugs, batchSlugs);
    if (!validated.valid) {
      summary.push({
        slug: validated.slug || "(empty)",
        rubric: validated.rubric || "-",
        status: "SKIPPED",
        note: validated.errors.join("; "),
      });
      continue;
    }

    batchSlugs.add(validated.slug);

    const localPhotoPath = path.join(PHOTOS_DIR, `${validated.slug}.jpg`);
    const hasLocalPhoto = fs.existsSync(localPhotoPath);
    let coverUrl = String(item.cover_image_url || "").trim();

    if (DRY_RUN) {
      const rowPreview = mapToArticleRow(
        item,
        validated,
        authorId,
        hasLocalPhoto ? `[upload:${STORAGE_BUCKET}/covers/${validated.slug}.jpg]` : coverUrl,
        TARGET_STATUS
      );
      summary.push({
        slug: rowPreview.slug,
        rubric: rowPreview.rubric,
        status: `DRY-RUN (${rowPreview.status})`,
        note: `cols=${Object.keys(rowPreview).length} | photo=${hasLocalPhoto ? "local-ready" : coverUrl ? "url-set" : "none"} | sources=${rowPreview.sources.length}`,
      });
      continue;
    }

    // 1. Upload photo to Supabase Storage bucket `news-media`
    if (hasLocalPhoto) {
      const buf = fs.readFileSync(localPhotoPath);
      const storagePath = `covers/${validated.slug}.jpg`;
      const { error: uploadErr } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(storagePath, buf, {
          contentType: detectMime(localPhotoPath),
          upsert: true,
        });
      if (uploadErr) {
        summary.push({
          slug: validated.slug,
          rubric: validated.rubric,
          status: "ERROR",
          note: `Storage upload failed: ${uploadErr.message}`,
        });
        continue;
      }
      const { data: pubData } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(storagePath);
      coverUrl = pubData.publicUrl;
      uploadedFiles.push(localPhotoPath);
    }

    // 2. Insert into `public.articles`
    let insertStatus = TARGET_STATUS;
    let row = mapToArticleRow(item, validated, authorId, coverUrl, insertStatus);
    let { data: inserted, error: insertErr } = await supabase
      .from("articles")
      .insert(row)
      .select("id, slug, status")
      .single();

    // Handle RLS blocking 'published' for 'wartawan' role
    if (
      insertErr &&
      insertStatus === "published" &&
      /row-level security|rls|permission|policy/i.test(insertErr.message)
    ) {
      console.error(
        `\n[post-batch] RLS blocked status='published' for '${validated.slug}'. Falling back to 'in_review'.\n${RLS_HINT_SQL}\n`
      );
      insertStatus = "in_review";
      row = mapToArticleRow(item, validated, authorId, coverUrl, insertStatus);
      const retry = await supabase
        .from("articles")
        .insert(row)
        .select("id, slug, status")
        .single();
      inserted = retry.data;
      insertErr = retry.error;
    }

    if (insertErr) {
      summary.push({
        slug: validated.slug,
        rubric: validated.rubric,
        status: "ERROR",
        note: `DB insert failed: ${insertErr.message}`,
      });
      continue;
    }

    history.push({
      slug: validated.slug,
      title: validated.title,
      rubric: validated.rubric,
      status: inserted?.status || insertStatus,
      date: new Date().toISOString(),
    });
    existingSlugs.add(validated.slug);

    summary.push({
      slug: validated.slug,
      rubric: validated.rubric,
      status: `INSERTED (${inserted?.status || insertStatus})`,
      note: coverUrl ? "photo uploaded" : "no photo",
    });
  }

  if (!DRY_RUN) {
    saveHistory(history);
    for (const filePath of uploadedFiles) {
      try {
        fs.unlinkSync(filePath);
      } catch {
        // Ignore cleanup failure
      }
    }
  }

  console.log("\n=== PUBLIKUM BATCH SUMMARY ===");
  console.table(summary);
}

await main();
