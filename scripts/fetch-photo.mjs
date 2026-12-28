#!/usr/bin/env node
/**
 * PUBLIKUM Legal Real-Photo Fetcher (0% AI, 100% Licensed)
 * Priority 1: Pexels API (requires PEXELS_API_KEY; landscape, width >= 1200px)
 * Priority 2: Wikimedia Commons MediaWiki API (strictly PD, CC0, CC BY, CC BY-SA)
 *
 * Usage:
 *   node scripts/fetch-photo.mjs --query "jakarta train station" --slug "nataru-2026"
 */

import fs from "node:fs";
import path from "node:path";
import { loadEnvFiles } from "./lib/env.mjs";

loadEnvFiles();

const OUT_DIR = path.join(process.cwd(), "tmp", "photos");
const MIN_BYTES = 50 * 1024; // > 50KB
const MIN_WIDTH = 1200;
const TIMEOUT_MS = 15000;

const BLOCKED_DOMAINS = [
  "shutterstock",
  "gettyimages",
  "istockphoto",
  "alamy",
  "dreamstime",
  "123rf",
  "depositphotos",
  "vecteezy",
  "stock.adobe",
  "watermark",
];

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--query" && argv[i + 1]) args.query = argv[++i];
    else if (argv[i] === "--slug" && argv[i + 1]) args.slug = argv[++i];
  }
  return args;
}

function stripHtml(text) {
  return String(text || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function isAllowedWikimediaLicense(licenseShort, licenseUrl) {
  const raw = `${licenseShort || ""} ${licenseUrl || ""}`.toLowerCase();
  if (!raw.trim()) return false;
  // Hard reject non-commercial, no-derivatives, fair use, or ambiguous tags
  if (
    /\bnc\b|non-?commercial|\bnd\b|no-?deriv|fair\s*use|copyrighted|all\s*rights\s*reserved/.test(
      raw
    )
  ) {
    return false;
  }
  return (
    /public\s*domain|\bpd\b|\bcc0\b|zero/.test(raw) ||
    /\bcc[\s-]*by(?:[\s-]*sa)?\b/.test(raw)
  );
}

function hasBlockedDomain(url) {
  const lower = String(url || "").toLowerCase();
  return BLOCKED_DOMAINS.some((d) => lower.includes(d));
}

function isValidImageBuffer(buf, mime) {
  if (!buf || buf.length <= MIN_BYTES) return false;
  const m = String(mime || "").toLowerCase();
  if (!m.startsWith("image/")) return false;
  // Magic bytes verification: JPEG, PNG, or WebP
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng =
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const isWebp =
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP";
  return isJpeg || isPng || isWebp;
}

async function fetchBufferWithTimeout(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "PUBLIKUM-PhotoFetcher/1.0 (+https://publikum.id; redaksi@publikum.id)",
        ...headers,
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const mime = res.headers.get("content-type") || "";
    const arrayBuf = await res.arrayBuffer();
    return { buf: Buffer.from(arrayBuf), mime };
  } finally {
    clearTimeout(timer);
  }
}

async function tryPexels(query) {
  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey) return null;

  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
    query
  )}&orientation=landscape&size=large&per_page=8`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Authorization: apiKey },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const photos = Array.isArray(data.photos) ? data.photos : [];
    for (const p of photos) {
      if ((p.width || 0) < MIN_WIDTH || (p.width || 0) <= (p.height || 0)) continue;
      const downloadUrl = p.src?.large2x || p.src?.large || p.src?.original;
      if (!downloadUrl || hasBlockedDomain(downloadUrl)) continue;
      const { buf, mime } = await fetchBufferWithTimeout(downloadUrl);
      if (!isValidImageBuffer(buf, mime)) continue;
      return {
        buf,
        creditLine: `Foto: ${p.photographer || "Kontributor"} / Pexels`,
        license: "Pexels License",
        sourceUrl: p.url || downloadUrl,
      };
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
  return null;
}

async function tryWikimedia(query) {
  const apiUrl =
    `https://commons.wikimedia.org/w/api.php?action=query&format=json` +
    `&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=${encodeURIComponent(query)}` +
    `&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1400`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(apiUrl, {
      signal: controller.signal,
      headers: {
        "User-Agent": "PUBLIKUM-PhotoFetcher/1.0 (+https://publikum.id; redaksi@publikum.id)",
      },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const pages = Object.values(data.query?.pages || {});

    for (const page of pages) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      if (!["image/jpeg", "image/png", "image/webp"].includes(info.mime)) continue;
      if ((info.width || 0) < MIN_WIDTH || (info.width || 0) <= (info.height || 0)) continue;

      const meta = info.extmetadata || {};
      const licenseShort = stripHtml(meta.LicenseShortName?.value);
      const licenseUrl = stripHtml(meta.LicenseUrl?.value);
      if (!isAllowedWikimediaLicense(licenseShort, licenseUrl)) continue;

      const candidateUrls = [info.thumburl, info.url].filter(Boolean);
      for (const downloadUrl of candidateUrls) {
        if (hasBlockedDomain(downloadUrl)) continue;
        try {
          const { buf, mime } = await fetchBufferWithTimeout(downloadUrl);
          if (!isValidImageBuffer(buf, mime)) continue;
          const artist = stripHtml(meta.Artist?.value).slice(0, 60) || "Wikimedia Commons";
          return {
            buf,
            creditLine: `Foto: ${artist} / Wikimedia Commons (${licenseShort})`,
            license: licenseShort,
            sourceUrl: info.descriptionurl || info.url,
          };
        } catch {
          continue;
        }
      }
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
  return null;
}

const { query, slug } = parseArgs(process.argv.slice(2));
if (!query || !slug) {
  console.error('Usage: node scripts/fetch-photo.mjs --query "<keywords>" --slug "<slug>"');
  process.exit(1);
}

const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
if (!safeSlug) {
  console.error("Invalid --slug value.");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

let result = await tryPexels(query);
if (!result) {
  result = await tryWikimedia(query);
}

if (!result) {
  console.error(
    `No legal landscape photo (>= ${MIN_WIDTH}px, > 50KB) found for query "${query}".`
  );
  process.exit(2);
}

const localPath = path.join("tmp", "photos", `${safeSlug}.jpg`);
fs.writeFileSync(path.join(process.cwd(), localPath), result.buf);

console.log(
  JSON.stringify(
    {
      localPath,
      creditLine: result.creditLine,
      license: result.license,
      sourceUrl: result.sourceUrl,
      bytes: result.buf.length,
    },
    null,
    2
  )
);
