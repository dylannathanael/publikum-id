#!/usr/bin/env node
/**
 * PUBLIKUM Zero-Browser Indonesian RSS & Trend Collector
 *
 * Usage:
 *   node scripts/fetch-news-batch.mjs              # Output compact JSON of top 25 candidate stories
 *   node scripts/fetch-news-batch.mjs --read URL1 URL2 ...  # Fetch clean plain-text body (~2,500 chars each)
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { loadEnvFiles, slugifyTitle } from "./lib/env.mjs";

loadEnvFiles();

const HISTORY_PATH = path.join(process.cwd(), "scripts", "posted-history.json");
const MAX_READ_CHARS = 2500;
const MAX_CANDIDATES = 25;
const REQUEST_TIMEOUT_MS = 12000;

const RSS_FEEDS = [
  {
    source: "Google News ID",
    url: "https://news.google.com/rss?hl=id&gl=ID&ceid=ID:id",
  },
  {
    source: "Google Trends ID",
    url: "https://trends.google.com/trending/rss?geo=ID",
  },
  {
    source: "Antara News",
    url: "https://www.antaranews.com/rss/terkini.xml",
  },
  {
    source: "CNBC Indonesia",
    url: "https://www.cnbcindonesia.com/news/rss",
  },
  {
    source: "Tempo",
    url: "https://rss.tempo.co/nasional",
  },
  {
    source: "Detik News",
    url: "https://news.detik.com/berita/rss",
  },
  {
    source: "Kompas Nasional",
    url: "https://rss.kompas.com/nasional",
  },
];

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(parseInt(num, 10)));
}

function stripTags(html) {
  return decodeHtmlEntities(
    String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeHtmlEntities(m[1]).trim() : "";
}

function parseRssItems(xml, source) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const raw of itemMatches) {
    const title = stripTags(extractTag(raw, "title")).slice(0, 220);
    const link = stripTags(extractTag(raw, "link") || extractTag(raw, "guid"));
    const pubDate = stripTags(extractTag(raw, "pubDate") || extractTag(raw, "dc:date"));
    const description = stripTags(
      extractTag(raw, "description") || extractTag(raw, "ht:news_item_title")
    ).slice(0, 260);
    if (!title || !link || !link.startsWith("http")) continue;
    items.push({
      title,
      source,
      pubDate: pubDate || new Date().toISOString(),
      link,
      snippet: description,
    });
  }
  return items;
}

function isYesterdayOrToday(pubDateStr) {
  const ts = Date.parse(pubDateStr);
  if (Number.isNaN(ts)) return true; // Keep items lacking parseable date
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  return ts >= cutoff;
}

function normalizeForDedup(text) {
  return slugifyTitle(text).replace(/-/g, " ").trim();
}

function jaccardSimilarity(a, b) {
  const sa = new Set(a.split(" ").filter((w) => w.length > 2));
  const sb = new Set(b.split(" ").filter((w) => w.length > 2));
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const w of sa) if (sb.has(w)) inter++;
  return inter / (sa.size + sb.size - inter);
}

function loadHistoryEntries() {
  try {
    if (!fs.existsSync(HISTORY_PATH)) return [];
    const data = JSON.parse(fs.readFileSync(HISTORY_PATH, "utf8"));
    return Array.isArray(data) ? data.slice(-50) : [];
  } catch {
    return [];
  }
}

async function fetchRecentSupabaseSlugs() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey || url.includes("your-project-ref")) {
    return [];
  }
  try {
    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("articles")
      .select("slug, title")
      .order("created_at", { ascending: false })
      .limit(60);
    if (error || !data) return [];
    return data;
  } catch {
    return [];
  }
}

async function fetchWithTimeout(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "PUBLIKUM-NewsCollector/1.0 (+https://publikum.id)",
        Accept: "application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8",
        ...headers,
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function extractMainText(html) {
  const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/i);
  const scope = articleMatch ? articleMatch[0] : html;
  // Pull paragraph text for cleaner editorial context without nav/footer chrome
  const paragraphs = [...scope.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]))
    .filter((p) => p.length >= 45);
  const body = paragraphs.length >= 2 ? paragraphs.join("\n\n") : stripTags(scope);
  return body.slice(0, MAX_READ_CHARS);
}

async function handleReadMode(urls) {
  const results = [];
  for (const url of urls) {
    try {
      const html = await fetchWithTimeout(url);
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      results.push({
        url,
        title: titleMatch ? stripTags(titleMatch[1]).slice(0, 180) : "",
        text: extractMainText(html),
        ok: true,
      });
    } catch (err) {
      results.push({
        url,
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
  console.log(JSON.stringify(results, null, 2));
}

async function handleCollectMode() {
  const [history, supaRows, ...feedResults] = await Promise.all([
    Promise.resolve(loadHistoryEntries()),
    fetchRecentSupabaseSlugs(),
    ...RSS_FEEDS.map(async (feed) => {
      try {
        const xml = await fetchWithTimeout(feed.url);
        return parseRssItems(xml, feed.source).slice(0, 12);
      } catch (err) {
        return { error: err instanceof Error ? err.message : String(err), source: feed.source };
      }
    }),
  ]);

  const knownSlugs = new Set([
    ...history.map((h) => h.slug).filter(Boolean),
    ...supaRows.map((r) => r.slug).filter(Boolean),
  ]);
  const knownTitles = [
    ...history.map((h) => normalizeForDedup(h.title || "")),
    ...supaRows.map((r) => normalizeForDedup(r.title || "")),
  ].filter(Boolean);

  const feedErrors = [];
  const allItems = [];
  for (const res of feedResults) {
    if (Array.isArray(res)) {
      allItems.push(...res);
    } else if (res && res.error) {
      feedErrors.push(`${res.source}: ${res.error}`);
    }
  }

  // Keep yesterday & today items, newest first
  const recentItems = allItems
    .filter((item) => isYesterdayOrToday(item.pubDate))
    .sort((a, b) => (Date.parse(b.pubDate) || 0) - (Date.parse(a.pubDate) || 0));

  const candidates = [];
  const seenNormalized = [];

  for (const item of recentItems) {
    const slug = slugifyTitle(item.title);
    const norm = normalizeForDedup(item.title);
    if (!norm || knownSlugs.has(slug)) continue;
    if (knownTitles.some((kt) => jaccardSimilarity(kt, norm) >= 0.65)) continue;
    if (seenNormalized.some((st) => jaccardSimilarity(st, norm) >= 0.65)) continue;

    seenNormalized.push(norm);
    candidates.push(item);
    if (candidates.length >= MAX_CANDIDATES) break;
  }

  if (feedErrors.length > 0) {
    console.error(`[fetch-news-batch] Feed warnings: ${feedErrors.join(" | ")}`);
  }
  console.log(
    JSON.stringify(
      {
        collectedAt: new Date().toISOString(),
        totalFetched: allItems.length,
        dedupedAgainstHistory: history.length,
        dedupedAgainstSupabase: supaRows.length,
        count: candidates.length,
        candidates,
      },
      null,
      2
    )
  );
}

const args = process.argv.slice(2);
const readIdx = args.indexOf("--read");
if (readIdx !== -1) {
  const urls = args.slice(readIdx + 1).filter((u) => u.startsWith("http"));
  if (urls.length === 0) {
    console.error('Usage: node scripts/fetch-news-batch.mjs --read "<url1>" "<url2>" ...');
    process.exit(1);
  }
  await handleReadMode(urls);
} else {
  await handleCollectMode();
}
