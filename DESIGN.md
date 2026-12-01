# DESIGN.md — BKB PAUD Anggrek 06

## Identitas & Arah Visual
- **Produk:** Website profil sekolah satu halaman untuk **BKB PAUD Anggrek 06** (Sukapura, Cilincing, Jakarta Utara, DKI Jakarta).
- **Audiens:** Anak usia PAUD/TK (ceria, visual ramah, interaktif lembut) dan orang tua/wali murid (rapi, jujur, mudah dibaca, meyakinkan).
- **Bahasa Visual:** Playful Tactile Storybook & Soft Claymorphism (disintesis dari panduan UI UX Pro Max dan warna nyata dari foto kegiatan sekolah).
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`
- **Mode Tema:** Terang (light mode) permanen karena audiens anak usia dini dan orang tua membutuhkan suasana hangat seperti pagi hari di sekolah.

## Palet Warna (Maksimal 2 Warna Inti + 1 Aksen + Netral)
Diambil langsung dari lingkungan nyata BKB PAUD Anggrek 06 (lapangan hijau rindang, seragam batik kuning, seragam olahraga & meja kelas merah hangat, balok kayu mainan):

| Peran | Token CSS | Hex | Alasan & Kontras (Terverifikasi `contrast-check.py`) |
| :--- | :--- | :--- | :--- |
| Latar Utama | `--bg-cream` | `#FFFBF3` | Kertas krem hangat seperti buku cerita; lembut di mata anak & orang tua. |
| Latar Pita Sekunder | `--bg-sand` | `#FFF3DC` | Membedakan antarbagian secara lembut tanpa garis keras. |
| Permukaan Kartu | `--bg-surface` | `#FFFFFF` | Kontras bersih untuk teks dan bingkai foto asli sekolah. |
| Teks Utama | `--ink-primary` | `#1D2939` | Kontras 14,70:1 di atas putih (WCAG AAA). |
| Teks Sekunder | `--ink-secondary` | `#475467` | Kontras 7,69:1 di atas putih (WCAG AAA). |
| Inti 1: Hijau Taman | `--color-green` | `#1B6B49` | Terinspirasi lapangan hijau sekolah; teks putih 6,47:1 (PASS AA). |
| Inti 1 (Tint) | `--color-green-soft` | `#E7F5EE` | Latar lembut untuk sorotan informatif; teks hijau 5,76:1 (PASS AA). |
| Inti 2: Kuning Batik | `--color-gold` | `#F2B705` | Terinspirasi seragam batik kuning anak; teks gelap 8,09:1 (PASS AAA). |
| Inti 2 (Tint) | `--color-gold-soft` | `#FEF3C7` | Latar label penanda "Contoh kegiatan" / placeholder; teks `#9A3412` 6,56:1. |
| Aksen Tunggal: Merah Terakota | `--color-accent` | `#B93827` | Dipakai hemat hanya untuk CTA utama dan indikator fokus aksi; teks putih 5,74:1 (PASS AA). |

## Tipografi
- **Heading (`--font-display`):** `Fredoka` (Google Fonts, fallback `ui-rounded, system-ui, sans-serif`) — bentuk huruf membulat, ramah, dan ceria seperti buku cerita anak.
- **Body (`--font-body`):** `Nunito` (Google Fonts, fallback `system-ui, -apple-system, sans-serif`) — sangat mudah dibaca untuk paragraf Bahasa Indonesia mulai dari 16px (`clamp` fluid type, line-height 1.6).

## Motif Identitas & Struktur RHYTHM 3
- **Motif Identitas:** Sudut membulat taktil bertingkat (kartu 24px, bingkai foto 20px, tombol 16px, lencana status 10px — tidak semua berbentuk pil), tepi tebal lembut bergaya mainan kayu/clay, serta lambang bunga anggrek SVG buatan sendiri.
- **Variasi Ritme Bagian:**
  1. **Navigasi:** Bilah atas ringkas, tombol "Menu" berlabel jelas di ponsel.
  2. **Hero (`#beranda`):** Split asimetris 2 kolom — judul, lokasi, sambutan, 2 CTA spesifik di kiri; panggung 3D Three.js Dunia Mainan Anggrek (balok kayu, awan, bintang, pelangi, bunga anggrek, teman mainan kayu melambai) di kanan dengan tombol jeda animasi & tombol "Goyangkan Mainan".
  3. **Tentang (`#tentang`):** Split editorial 2 kolom — foto bersama murid & guru (`1280x720`, `fetchpriority="high"`) di kiri; pengantar faktual dan 3 fokus pendampingan di kanan.
  4. **Kegiatan (`#kegiatan`):** Kartu utama horizontal (foto kelas balok kayu + "Bermain Sambil Belajar") + daftar bervariasi 3 kegiatan contoh dengan ikon SVG buatan sendiri dan filter kategori (Semua / Di Dalam Kelas / Di Luar Ruangan). Semua ditandai jujur sebagai **Contoh kegiatan**.
  5. **Galeri (`#galeri`):** Album foto asimetris menampilkan 5 foto asli dari `assets/images/` dengan lightbox aksesibel (`<dialog>`, Escape, tombol Sebelumnya/Berikutnya, fokus kembali ke pemicu).
  6. **Lokasi & Kontak (`#kontak`):** Panel 2 bagian — peta ilustrasi wilayah Sukapura, Cilincing + tombol "Salin Alamat Wilayah" di kiri; tabel informasi kontak & jadwal dengan placeholder jujur `[Belum diisi pihak sekolah]` di kanan.
  7. **Footer:** Ringkas 1 baris/2 blok dengan nama sekolah, lokasi, dan tautan kembali ke atas.

## Prinsip Gerakan (MOTION 2)
- Animasi Three.js ringan (< 20 mesh, pixelRatio <= 1.5, berhenti otomatis saat di luar layar/tab tersembunyi).
- Interaksi lembut: goyangan pegas (damped spring) saat kursor/sentuhan mengenai mainan atau tombol "Goyangkan Mainan" ditekan.
- Menghormati `prefers-reduced-motion: reduce` (mode statis) dan menyediakan tombol jeda animasi (R-39).
- Tidak ada suara otomatis, tidak ada kedipan, tidak ada animasi berlebihan di setiap elemen.
