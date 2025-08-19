# Todo CRUD Next.js + Postgres (Vercel Ready)

## Fitur
- Next.js App Router (app/)
- API Route: /api/todos (CRUD)
- Database: Postgres (host: 10.20.11.30, user: root, password: passwordmysqltim10, db: crudpaas)
- Koneksi DB: lib/db.ts
- UI CRUD: app/page.tsx
- Siap deploy ke Vercel

## Setup Lokal
1. Install dependencies:
   ```
npm install
   ```
2. Pastikan database sudah ada dan tabel Todo sudah dibuat:
   ```sql
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE IF NOT EXISTS "Todo" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" TEXT NOT NULL,
  "done" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
);
   ```
3. Jalankan lokal:
   ```
npm run dev
   ```
4. Deploy ke Vercel: push ke GitHub, import ke Vercel, set DATABASE_URL, deploy.

## Struktur Folder
- app/page.tsx: UI utama
- app/api/todos/route.ts: API CRUD
- lib/db.ts: koneksi database
- .env.local: variabel env (DATABASE_URL)
- package.json: dependencies & scripts
- vercel.json: config opsional

---

> Untuk pertanyaan lebih lanjut, hubungi pengajar.
