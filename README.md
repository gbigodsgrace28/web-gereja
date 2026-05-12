# GBI God's Grace Website

Proyek Next.js + Tailwind CSS untuk website gereja modern.

## Struktur halaman

- Home
- About
- Schedule
- Live
- Sermons
- Events
- Gallery
- Blog
- Prayer Request
- Ministry
- Admin Dashboard
- Contact

## Menjalankan proyek

1. Instal dependensi:
   ```bash
   npm install
   ```
2. Jalankan development server:
   ```bash
   npm run dev
   ```

Website ini dirancang untuk mendukung informasi jemaat cepat, sambutan pengunjung baru, layanan komunitas, media & pengumuman, serta memperkuat identitas gereja.

## Fitur terbaru

- Gallery dengan foto acara dan pelayanan.
- Dashboard admin interaktif dengan ringkasan dan filter cepat.
- Halaman live dengan preview Facebook Live dan status streaming.

## Email & Backend

Sebelum menggunakan form permohonan doa, salin `.env.example` ke `.env.local` dan isi konfigurasi SMTP:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
