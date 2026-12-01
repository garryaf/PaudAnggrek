# BKB PAUD Anggrek 06

Website profil sekolah satu halaman untuk **BKB PAUD Anggrek 06**, berlokasi di **Sukapura, Cilincing, Jakarta Utara, DKI Jakarta**.

## Teknologi Proyek
- **Framework / Build Tool:** Vite (`vite`)
- **Frontend:** HTML semantik, CSS responsif, JavaScript ES Modules, dan Three.js (`three`) untuk adegan 3D mainan interaktif ringan di area hero
- **Package Manager:** `npm` (`package-lock.json`)
- **Environment Variable:** Tidak ada yang wajib diatur (situs statis murni tanpa API key atau data rahasia)

## Menjalankan Secara Lokal

Pastikan Node.js (versi 18 atau lebih baru) dan `npm` sudah terpasang.

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev

# 3. Build produksi (hasil ke folder dist/)
npm run build

# 4. Pratinjau hasil build produksi secara lokal
npm run preview
```

## Mengubah Konten & Placeholder Sekolah
- Data alamat lengkap, nomor telepon/WhatsApp, jam belajar, biaya, contoh kegiatan, serta keterangan galeri dipusatkan di [`src/data/schoolContent.js`](src/data/schoolContent.js) agar mudah diperbarui oleh pihak sekolah.
- Foto kegiatan sekolah berada di folder [`assets/images/`](assets/images/).

## Deployment ke Vercel

Konfigurasi deployment sudah disiapkan di [`vercel.json`](vercel.json).

### Opsi 1: Melalui Dashboard Vercel (Direkomendasikan)
1. Buka [vercel.com/new](https://vercel.com/new) dan masuk menggunakan akun GitHub.
2. Pilih repositori ini (`PaudAnggrek`) lalu klik **Import**.
3. Pastikan pengaturan berikut terdeteksi otomatis (sesuai `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Biarkan bagian **Environment Variables** kosong (tidak diperlukan variabel apa pun).
5. Klik **Deploy**.

### Opsi 2: Melalui Vercel CLI
```bash
npx vercel
# Untuk deploy ke production:
npx vercel --prod
```
