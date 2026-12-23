# PUBLIKUM (`publikum.id`)

Portal berita digital modern Indonesia untuk Gen Z & Milenial, dibangun dengan **Next.js (App Router, Static Export)**, **TypeScript**, dan **Tailwind CSS** — dioptimalkan untuk hosting **Rp0 di Cloudflare Pages**.

---

## Nama Repositori GitHub yang Disarankan
- `publikum-id` (atau `publikum-web`)

---

## Konfigurasi Deploy Cloudflare Pages (Rp0)

1. Push folder project ini ke repositori GitHub Anda.
2. Masuk ke **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Pilih repositori `publikum-id`, lalu masukkan konfigurasi build berikut:

| Pengaturan | Nilai |
| --- | --- |
| **Framework preset** | `Next.js (Static HTML Export)` |
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Environment variable (Node)** | `NODE_VERSION = 22` |

### Environment Variables Opsional (Jika Menggunakan Supabase Live)
Tambahkan di **Settings → Environment variables** Cloudflare Pages:
- `NEXT_PUBLIC_SUPABASE_URL` — URL proyek Supabase Anda
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Anon/Publishable key Supabase Anda
- `NEXT_PUBLIC_SITE_URL` — `https://publikum.id` (atau subdomain sementara `https://publikum-id.pages.dev`)

> **Catatan:** Seluruh aset gambar menggunakan path relatif (`/images/...`) serta dilengkapi `public/_headers` dan `public/_redirects`, sehingga perpindahan dari `*.pages.dev` ke custom domain `publikum.id` berjalan mulus tanpa ubah kode.

---

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa hasil static export lokal (`out/`):

```bash
npm run build
```
