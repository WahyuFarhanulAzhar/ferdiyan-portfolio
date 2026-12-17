# Ferdiyan Aditya — Portfolio

Next.js + GSAP. Konten (foto, kategori/menu, nama, email, Instagram) dikelola lewat **Sanity Studio** di `/studio`.
Selama Sanity belum terhubung, website menampilkan foto demo dari `src/data/demo.ts`.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000  ·  admin: http://localhost:3000/studio
```

## Menghubungkan Sanity (sekali saja)

1. Login di [sanity.io](https://www.sanity.io) (pakai akun Google/GitHub juga bisa).
2. Buka [sanity.io/manage](https://www.sanity.io/manage) → **Create new project**. Dataset: `production` (public).
3. Salin **Project ID** dari halaman project.
4. Di folder ini, salin `.env.example` menjadi `.env.local` lalu isi:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=abc123xy
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
5. Restart `npm run dev`, buka `/studio`, login. Jika diminta menambahkan **CORS origin**, setujui
   (`http://localhost:3000`, centang *Allow credentials*). Ulangi untuk domain website setelah online.
6. Undang pemilik/editor lain: sanity.io/manage → project → **Members** → Invite (role *Administrator*).

## Mengelola konten di /studio

- **Categories & photos** — satu dokumen per kategori (Portrait, Landscape, …).
  - *Name* = teks di menu. *URL* → klik **Generate**.
  - *Photos* = drop banyak foto sekaligus, geser untuk mengubah urutan. Judul per foto opsional.
  - Urutan kategori di daftar (drag) = urutan menu.
  - Klik **Publish** setelah selesai.
- **Settings** — nama, email, link Instagram.
- Halaman **All** otomatis menggabungkan semua kategori (bergantian: foto ke-1 tiap kategori, lalu ke-2, dst).
- Perubahan muncul di website maksimal ±1 menit setelah Publish.

## Deploy ke Vercel (manual, tanpa GitHub)

```bash
npx vercel login            # login dengan akun Vercel pemilik
npx vercel                  # pertama kali: buat project baru, setting default (Next.js) sudah benar
npx vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID production   # isi: s3nzyo68
npx vercel env add NEXT_PUBLIC_SANITY_DATASET production      # isi: production
npx vercel env add NEXT_PUBLIC_SITE_URL production            # isi: https://domainanda.com (setelah domain aktif)
npx vercel --prod           # deploy ke production
```

Update kode berikutnya cukup `npx vercel --prod`. Update konten (foto/menu) **tidak perlu deploy** — cukup Publish di Studio.

### Domain & akses Studio

1. Vercel → project → **Settings → Domains** → tambahkan domain, lalu atur DNS sesuai petunjuk yang ditampilkan Vercel.
2. sanity.io/manage → project → **API → CORS origins** → tambahkan `https://domainanda.com`
   (dan URL `*.vercel.app` jika ingin dipakai juga), centang **Allow credentials**.
3. Studio online: `https://domainanda.com/studio` — login dengan akun Sanity yang sama.
4. Set `NEXT_PUBLIC_SITE_URL` ke domain tersebut lalu `npx vercel --prod`, supaya canonical, sitemap dan preview share memakai domain baru.

## SEO

- Meta title/description, Open Graph & Twitter card (gambar share = foto pertama), canonical per halaman.
- `/sitemap.xml` (termasuk foto), `/robots.txt` (Studio diblokir), data terstruktur schema.org `Person`.
- Daftarkan domain di [Google Search Console](https://search.google.com/search-console) lalu submit `https://domainanda.com/sitemap.xml`.
