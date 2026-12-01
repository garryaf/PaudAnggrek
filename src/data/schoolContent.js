import imgFotoBersama from '../../assets/images/WhatsApp Image 2026-12-01 at 20.28.42.jpeg';
import imgSimpaiPagi from '../../assets/images/WhatsApp Image 2026-12-01 at 20.31.22.jpeg';
import imgKebersamaanOrangTua from '../../assets/images/bkbpaudibuibu.jpeg';
import imgOlahragaSimpai from '../../assets/images/kegiatan anak tk.jpeg';
import imgBelajarKelas from '../../assets/images/kegiatanpaudanggrek.jpeg';

export const SCHOOL_INFO = {
  name: 'BKB PAUD Anggrek 06',
  shortLocation: 'Sukapura, Cilincing, Jakarta Utara, DKI Jakarta',
  // Placeholder jujur: silakan ganti nilai di bawah ini dengan data resmi pihak sekolah.
  contactPlaceholders: [
    {
      label: 'Wilayah Lokasi',
      value: 'Sukapura, Cilincing, Jakarta Utara, DKI Jakarta',
      isPlaceholder: false,
      note: 'Alamat lengkap jalan dan RT/RW dapat ditambahkan di sini oleh pihak sekolah.',
    },
    {
      label: 'Alamat Lengkap',
      value: '[Belum diisi pihak sekolah]',
      isPlaceholder: true,
      note: 'Contoh: Nama jalan, nomor rumah/gedung, RT/RW, dan patokan terdekat.',
    },
    {
      label: 'Nomor Telepon / WhatsApp',
      value: '[Belum diisi pihak sekolah]',
      isPlaceholder: true,
      note: 'Isi nomor kontak resmi pengurus atau guru yang dapat dihubungi orang tua.',
    },
    {
      label: 'Jam Belajar',
      value: '[Belum diisi pihak sekolah]',
      isPlaceholder: true,
      note: 'Isi hari aktif dan jadwal masuk serta pulang anak.',
    },
    {
      label: 'Informasi Biaya',
      value: '[Belum diisi pihak sekolah]',
      isPlaceholder: true,
      note: 'Isi keterangan pendaftaran atau iuran resmi apabila sudah tersedia.',
    },
  ],
};

export const ACTIVITIES = [
  {
    id: 'bermain-belajar',
    title: 'Bermain Sambil Belajar',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: true,
    summary:
      'Anak mengenal huruf, angka, warna, dan bentuk melalui balok kayu, buku latihan, dan permainan meja bersama teman sebaya.',
    image: {
      src: imgBelajarKelas,
      width: 1200,
      height: 1600,
      alt: 'Beberapa anak duduk mengelilingi meja merah di dalam kelas sambil menulis di buku latihan dengan rak balok kayu di belakang mereka',
    },
  },
  {
    id: 'gerak-motorik',
    title: 'Gerak dan Permainan Luar Ruangan',
    category: 'luar',
    categoryLabel: 'Di Luar Ruangan',
    isExample: true,
    featured: false,
    iconType: 'hoop',
    summary:
      'Melatih keseimbangan, keberanian, dan koordinasi tubuh lewat permainan melompati simpai dan aktivitas gerak pagi di halaman.',
  },
  {
    id: 'menggambar-mewarnai',
    title: 'Menggambar dan Mewarnai',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: false,
    iconType: 'crayon',
    summary:
      'Mengasah imajinasi dan kekuatan jari anak lewat coretan warna, kertas gambar, dan karya sederhana yang bisa dibawa pulang.',
  },
  {
    id: 'cerita-bernyanyi',
    title: 'Membaca Cerita dan Bernyanyi',
    category: 'kelas',
    categoryLabel: 'Di Dalam Kelas',
    isExample: true,
    featured: false,
    iconType: 'book',
    summary:
      'Menumbuhkan kosakata, keberanian berbicara, dan suasana akrab lewat dongeng bergambar serta lagu anak yang riang.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'foto-bersama-lapangan',
    src: imgFotoBersama,
    width: 1280,
    height: 720,
    layout: 'wide',
    caption: 'Kebersamaan murid dan para pendidik di halaman bermain yang rindang.',
    alt: 'Murid-murid berseragam batik biru kuning dan para guru berfoto bersama di lapangan luar ruangan berpagar hijau yang dikelilingi pepohonan',
  },
  {
    id: 'belajar-di-kelas',
    src: imgBelajarKelas,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Suasana belajar dan menulis di meja kelompok dengan rak balok mainan kayu.',
    alt: 'Anak-anak duduk mengelilingi meja merah di ruang kelas sambil berlatih menulis di buku kotak dengan rak balok kayu dan alat warna di belakangnya',
  },
  {
    id: 'simpai-motorik-1',
    src: imgSimpaiPagi,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Kegiatan melompati simpai rotan secara bergantian saat aktivitas luar ruangan.',
    alt: 'Anak-anak berseragam olahraga merah putih berbaris rapi dan bergantian melompati simpai rotan di lapangan sekolah',
  },
  {
    id: 'kebersamaan-orang-tua',
    src: imgKebersamaanOrangTua,
    width: 1280,
    height: 960,
    layout: 'landscape',
    caption: 'Momen kebersamaan para guru dan orang tua wali murid di area pendopo sekolah.',
    alt: 'Para ibu guru dan orang tua murid berkumpul dan berfoto bersama dengan hangat di area pendopo beratap sekolah',
  },
  {
    id: 'simpai-motorik-2',
    src: imgOlahragaSimpai,
    width: 1200,
    height: 1600,
    layout: 'portrait',
    caption: 'Latihan keseimbangan langkah di halaman bermain bersama teman-teman.',
    alt: 'Seorang anak berseragam olahraga merah putih melangkah melewati simpai rotan di halaman luar ruangan sambil diperhatikan teman-temannya yang mengantre',
  },
];
