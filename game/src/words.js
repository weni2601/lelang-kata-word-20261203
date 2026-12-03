// LELANG KATA — daftar kata Indonesia + validasi + skor (1 tugas: semua soal kata).
import { LETTER_POINTS } from './config.js';

// Daftar kata yang diakui game (3–7 huruf, huruf besar). Disusun dari kata-kata
// Indonesia umum: benda, alam, hewan, makanan, warna, angka, dan kata kerja.
// Rak pemain maksimal 7 huruf, jadi kata di atas 7 huruf tidak dimasukkan.
export const WORDS = [
  'AKU', 'KAU', 'DIA', 'API', 'AIR', 'IBU', 'BAU', 'INI', 'ITU', 'ADA', 'APA',
  'AYO', 'JUS', 'TEH', 'MIE', 'GAS', 'ZAT', 'UAP', 'NOL', 'DUA', 'TUA', 'ABU',
  'SAYA', 'KAMU', 'KITA', 'KAMI', 'ANDA', 'ORANG', 'ANAK', 'BAYI', 'PRIA',
  'NASI', 'ROTI', 'SOTO', 'SATE', 'KOPI', 'SUSU', 'GULA', 'MATA', 'KAKI',
  'HATI', 'JIWA', 'PAGI', 'SORE', 'LAUT', 'DESA', 'KOTA', 'MEJA', 'PENA',
  'BUKU', 'GURU', 'TEMAN', 'ADIK', 'BIBI', 'LARI', 'KUAT', 'BARU', 'LAMA',
  'MUDA', 'BAIK', 'AWAL', 'ATAS', 'KIRI', 'LUAR', 'JAUH', 'SANA', 'SINI',
  'MANA', 'IKAN', 'AYAM', 'SAPI', 'KUDA', 'ULAR', 'HIU', 'PAUS', 'KURA',
  'RUSA', 'UNTA', 'TARI', 'SENI', 'LAGU', 'FILM', 'BOLA', 'DADU', 'GONG',
  'KACA', 'ATAP', 'EMAS', 'BESI', 'BAJA', 'ASAP', 'DEBU', 'ZONA', 'FOTO',
  'SATU', 'TIGA', 'LIMA', 'ENAM', 'RIBU', 'JUTA', 'BIRU', 'UNGU', 'PINK',
  'DOA', 'JAMU', 'KAYU', 'BATU', 'DAUN', 'RUMAH', 'PINTU', 'KURSI', 'LAMPU',
  'MURID', 'KAKAK', 'NENEK', 'PAMAN', 'TANTE', 'MAKAN', 'MINUM', 'TIDUR',
  'JALAN', 'SEDIH', 'MARAH', 'TAKUT', 'CEPAT', 'BESAR', 'KECIL', 'TINGGI',
  'PINTAR', 'RAJIN', 'MALAS', 'SABAR', 'JUJUR', 'BURUK', 'BENAR', 'SALAH',
  'MULAI', 'AKHIR', 'TENGAH', 'BAWAH', 'DEPAN', 'KANAN', 'DALAM', 'DEKAT',
  'KAPAN', 'SIAPA', 'BIBIR', 'LEHER', 'BAHU', 'JARI', 'KUKU', 'RAMBUT',
  'GIGI', 'LIDAH', 'HIDUNG', 'TELINGA', 'BINTANG', 'LANGIT', 'AWAN',
  'PETIR', 'SALJU', 'ANGIN', 'BADAI', 'OMBAK', 'DANAU', 'BUKIT', 'TAMAN',
  'KEBUN', 'SAWAH', 'TOKO', 'MASJID', 'GEREJA', 'KUIL', 'MUSEUM', 'HOTEL',
  'KAFE', 'WARUNG', 'KANTIN', 'DAPUR', 'KAMAR', 'RUANG', 'KANTOR', 'GUDANG',
  'PABRIK', 'BENGKEL', 'SENJA', 'FAJAR', 'SUBUH', 'SIANG', 'MALAM', 'BULAN',
  'HUJAN', 'PANAS', 'PANTAI', 'SUNGAI', 'GUNUNG', 'HUTAN', 'LADANG',
  'SEKOLAH', 'KAMPUS', 'ISTANA', 'TEATER', 'STADION', 'BANDARA', 'STASIUN',
  'CINTA', 'RINDU', 'KANGEN', 'MIMPI', 'SYUKUR', 'USAHA', 'KERJA', 'TUGAS',
  'UJIAN', 'NILAI', 'SUKSES', 'GAGAL', 'MENANG', 'KALAH', 'JUARA', 'HADIAH',
  'CERITA', 'DONGENG', 'LEGENDA', 'MITOS', 'SEJARAH', 'BUDAYA', 'MUSIK',
  'LUKISAN', 'PUISI', 'NOVEL', 'KOMIK', 'DRAMA', 'OPERA', 'BALET', 'SIRKUS',
  'SULAP', 'MAINAN', 'GASING', 'CATUR', 'DOMINO', 'KARTU', 'PIANO', 'GITAR',
  'BIOLA', 'DRUM', 'KERAMIK', 'PERAK', 'PERMATA', 'INTAN', 'MUTIARA',
  'KRISTAL', 'TEMBAGA', 'PASIR', 'TANAH', 'CAHAYA', 'GELAP', 'TERANG',
  'CERMIN', 'DINDING', 'LANTAI', 'TANGGA', 'KOLAM', 'SUMUR', 'PAGAR',
  'HALAMAN', 'TERAS', 'BALKON', 'KUCING', 'ANJING', 'BURUNG', 'BEBEK',
  'GAJAH', 'SINGA', 'KATAK', 'LEBAH', 'SEMUT', 'LALAT', 'CICAK', 'TOKEK',
  'BUAYA', 'PENYU', 'TIKUS', 'MONYET', 'KANCIL', 'BANTENG', 'KERBAU',
  'ZEBRA', 'PANDA', 'KOALA', 'PISANG', 'MANGGA', 'JERUK', 'APEL', 'MELON',
  'NANAS', 'KELAPA', 'DURIAN', 'SALAK', 'GARAM', 'CABAI', 'TOMAT', 'BAYAM',
  'WORTEL', 'KAMBING', 'HARIMAU', 'NYAMUK', 'KELINCI', 'BERUANG', 'JERAPAH',
  'KANGURU', 'HAMSTER', 'BAKSO', 'BAWANG', 'KENTANG', 'BELAJAR', 'BEKERJA',
  'BERMAIN', 'TERTAWA', 'BAHAGIA', 'BERANI', 'LAMBAT', 'PANJANG', 'PENDEK',
  'RENDAH', 'CANTIK', 'TAMPAN', 'SELESAI', 'DIMANA', 'KENAPA', 'MEREKA',
  'BELIAU', 'WANITA', 'REMAJA', 'DEWASA', 'PELANGI', 'LEMBAH', 'BANGUN',
  'LOMPAT', 'MENARI', 'MEMBACA', 'MENULIS', 'FAKTA', 'VIDEO', 'VIRUS',
  'VAKSIN', 'VITAMIN', 'PROTEIN', 'KALSIUM', 'RADIO', 'KAMERA', 'DELAPAN',
  'SEPULUH', 'MERAH', 'HIJAU', 'KUNING', 'PUTIH', 'HITAM', 'COKELAT',
  'ORANYE', 'BATIK', 'SONGKET', 'TENUN', 'KENDANG', 'WAYANG', 'TOPENG',
  'MILYAR', 'AKAN', 'ATAU', 'DAN', 'YANG', 'UNTUK', 'DENGAN', 'KARENA',
  'SUDAH', 'BELUM', 'JUGA', 'HANYA', 'SANGAT', 'LEBIH', 'KURANG', 'SAMA',
  'LAIN', 'SETIAP', 'SEMUA', 'BANYAK', 'SEDIKIT', 'TIDAK', 'JANGAN',
  'BOLEH', 'HARUS', 'BISA', 'MAU', 'SUKA', 'TAHU', 'LIHAT', 'DENGAR',
  'BICARA', 'TANYA', 'JAWAB', 'CARI', 'DAPAT', 'BERI', 'AMBIL', 'BUAT',
  'PAKAI', 'SIMPAN', 'BACA', 'TULIS', 'HITUNG', 'INGAT', 'LUPA', 'PULANG',
  'DATANG', 'PERGI', 'DUDUK', 'BERDIRI',
];

const WORD_SET = new Set(WORDS);

// Apakah kata diakui game (huruf besar, ada di daftar).
export function isValidWord(word) {
  return typeof word === 'string' && word.length >= 3 && WORD_SET.has(word.toUpperCase());
}

// Skor kata: jumlah poin huruf; dikali 2 bila panjang >= 5 huruf.
export function wordScore(word) {
  const w = word.toUpperCase();
  let sum = 0;
  for (const ch of w) sum += LETTER_POINTS[ch] ?? 0;
  if (w.length >= 5) sum *= 2;
  return sum;
}

// Apakah kata bisa disusun dari rak huruf (tiap huruf dipakai sesuai jumlahnya).
export function canForm(word, rack) {
  const have = {};
  for (const ch of rack) have[ch] = (have[ch] ?? 0) + 1;
  for (const ch of word.toUpperCase()) {
    if (!have[ch]) return false;
    have[ch]--;
  }
  return true;
}

// Kata terbaik dari sebuah rak: yang terpanjang, lalu skor tertinggi.
export function bestWord(rack) {
  let best = null;
  for (const w of WORDS) {
    if (w.length < 3 || !canForm(w, rack)) continue;
    if (best === null || w.length > best.length || (w.length === best.length && wordScore(w) > wordScore(best))) {
      best = w;
    }
  }
  return best;
}
