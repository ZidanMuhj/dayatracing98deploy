# Dayat Racing E-Commerce — Login Supabase/Vercel Fixed

Versi ini sudah diperbaiki agar login dan registrasi benar-benar memanggil API backend, kemudian memeriksa akun pada tabel `users` di Supabase. Login tidak lagi dibuat secara lokal dengan token palsu.

## File utama yang diperbaiki

- `src/components/AuthModal.tsx`
- `api/routes/auth.ts`
- `api/app.ts`
- `api/index.ts`
- `src/db/index.ts`
- `vercel.json`

## Menjalankan secara lokal

1. Pastikan Node.js sudah terpasang.
2. Salin `.env.example` menjadi `.env`.
3. Isi `SUPABASE_SECRET_KEY` dan `JWT_SECRET` pada `.env`.
4. Jalankan:

```bash
npm install
npm run dev
```

Website lokal tersedia di `http://localhost:3000`.

## Environment Variables di Vercel

Buka **Vercel → Project → Settings → Environment Variables**, lalu tambahkan untuk Production, Preview, dan Development:

```env
SUPABASE_URL=https://lqdxxhskawtdyicoppmr.supabase.co
SUPABASE_SECRET_KEY=ISI_SECRET_KEY_DARI_SUPABASE
JWT_SECRET=ISI_STRING_ACAK_YANG_PANJANG
APP_URL=https://NAMA-PROJECT-ANDA.vercel.app
```

Secret key Supabase dapat diambil dari **Supabase → Project Settings / API Keys**. Gunakan key server-side seperti `sb_secret_...` atau legacy `service_role`. Jangan menaruh secret key pada variabel yang diawali `VITE_` karena variabel tersebut dapat masuk ke bundle browser.

Setelah Environment Variables disimpan, buka **Deployments → Redeploy**.

## Mengecek koneksi setelah deploy

Buka:

```text
https://NAMA-PROJECT-ANDA.vercel.app/api/health
```

Hasil yang benar:

```json
{
  "ok": true,
  "databaseConfigured": true,
  "databaseConnected": true,
  "environment": "vercel"
}
```

## Akun awal

Akun berikut tersedia apabila `supabase_schema.sql` sudah dijalankan pada SQL Editor Supabase:

- Admin: `admin@dayat.com` / `admin123`
- Pembeli: `buyer@dayat.com` / `buyer123`

## Catatan database

Jalankan `supabase_schema.sql` hanya jika tabel `users`, `products`, dan `orders` belum dibuat atau Anda memang ingin melakukan reset. Bagian awal file tersebut menghapus tabel lama.
