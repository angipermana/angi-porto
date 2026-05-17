# AngiStudio.dev — Panduan Konten & CMS

## 🖥️ Cara Menjalankan Admin CMS (Lokal)

Decap CMS memungkinkan Anda mengelola konten melalui antarmuka visual tanpa perlu edit file secara manual.

### Langkah 1: Jalankan dev server + CMS proxy sekaligus

```bash
npm run dev:cms
```

Ini akan menjalankan:
- Astro dev server di → **http://localhost:4321**
- Decap CMS proxy di → **http://localhost:8081**

### Langkah 2: Buka Admin Panel

Pergi ke: **http://localhost:4321/admin/index.html**

### Langkah 3: Login

Saat local development, CMS langsung terhubung ke file sistem tanpa perlu login.

---

## 📝 Struktur Konten

| Koleksi | Folder | Format |
|---|---|---|
| Blog (EN) | `src/content/blog/en/` | `.mdx` |
| Blog (ID) | `src/content/blog/id/` | `.mdx` |
| Portfolio | `src/content/portfolio/` | `.mdx` |
| Plugins | `src/content/plugins/` | `.mdx` |
| Testimonials | `src/content/testimonials/` | `.json` |

---

## ✍️ Cara Tambah Artikel Manual (Tanpa CMS)

Buat file baru di `src/content/blog/id/nama-artikel.mdx`:

```mdx
---
title: "Judul Artikel Saya"
description: "Deskripsi SEO maks 160 karakter."
publishDate: 2026-05-17
tags: ["wordpress", "seo"]
category: "web-dev"
lang: "id"
author: "Angi"
featured: false
draft: false
---

## Isi artikel di sini

Konten dalam **Markdown**...
```

Simpan file → Astro otomatis hot-reload → artikel langsung muncul.

---

## 🌐 CMS di Production (Vercel + GitHub)

Untuk mengaktifkan CMS di production, edit `public/admin/config.yml`:

```yaml
# Ganti ini:
backend:
  name: git-gateway

local_backend: true

# Dengan ini:
backend:
  name: github
  repo: USERNAME/REPO_NAME   # ganti dengan repo GitHub Anda
  branch: main
```

Lalu aktifkan **Netlify Identity** atau setup **GitHub OAuth** di Vercel.

---

## 🏷️ Nilai yang Valid

### `category` (blog):
- `web-dev`
- `seo`
- `digital-marketing`
- `odoo`

### `category` (portfolio):
- `website`
- `seo`
- `odoo`
- `plugin`
- `ads`
