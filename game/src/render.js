// LELANG KATA — semua gambar di canvas (1 tugas: menggambar tiap layar).
import { COLORS, H, LOT_COUNT, RIVALS, W } from './config.js';
import { LETTER_POINTS } from './config.js';
import { bestWord, wordScore } from './words.js';

const FONT = '"Trebuchet MS", Verdana, sans-serif';
const font = (px, bold = true) => `${bold ? 'bold ' : ''}${px}px ${FONT}`;

// Kotak bersudut membulat.
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Tombol: digambar + didaftarkan sebagai area klik.
function button(ctx, hits, id, x, y, w, h, label, bg, fg = COLORS.ink, px = 26) {
  ctx.fillStyle = bg;
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.font = font(px);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  hits.push({ id, x, y, w, h });
}

// Satu ubin huruf (dengan poin kecil di sudut).
function tile(ctx, x, y, size, letter, opts = {}) {
  ctx.fillStyle = opts.bg ?? COLORS.panel;
  rr(ctx, x, y, size, size, 10);
  ctx.fill();
  ctx.strokeStyle = opts.border ?? COLORS.goldDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(Math.floor(size * 0.52));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, x + size / 2, y + size / 2 + 1);
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(Math.floor(size * 0.22));
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(String(LETTER_POINTS[letter] ?? 0), x + size - 7, y + size - 6);
}

// Baris koin: ikon koin + angka besar.
function coinsLine(ctx, x, y, coins, color = COLORS.gold) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + 14, y, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7A5B00';
  ctx.font = font(18);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('¢', x + 14, y + 1);
  ctx.fillStyle = COLORS.white;
  ctx.font = font(26);
  ctx.textAlign = 'left';
  ctx.fillText(String(coins), x + 34, y + 1);
}

// Bilah atas: judul + fase + koin pemain.
function topBar(ctx, state) {
  ctx.fillStyle = COLORS.bg2;
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = COLORS.gold;
  ctx.fillRect(0, 64, W, 4);
  ctx.fillStyle = COLORS.gold;
  ctx.font = font(32);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('LELANG KATA', 20, 33);
  ctx.fillStyle = COLORS.teal;
  ctx.font = font(20, false);
  ctx.textAlign = 'center';
  const phaseLabel = state.phase === 'result'
    ? `Hasil Ronde ${state.round}/${state.totalRounds}`
    : { title: 'Lelang Huruf', auction: 'Lelang Huruf', spell: 'Susun Kata' }[state.phase];
  ctx.fillText(phaseLabel, W / 2, 33);
  coinsLine(ctx, W - 170, 32, state.coins.player);
}

// Panel rival (kiri) di fase lelang.
function rivalsPanel(ctx, state) {
  const x = 16, y = 84, w = 296, h = 400;
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(24);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('RIVAL', x + 18, y + 36);
  let cy = y + 66;
  for (const rival of RIVALS) {
    ctx.fillStyle = rival.color;
    rr(ctx, x + 14, cy, w - 28, 150, 12);
    ctx.fill();
    ctx.fillStyle = COLORS.white;
    ctx.font = font(24);
    ctx.fillText(rival.name, x + 28, cy + 32);
    ctx.font = font(20, false);
    ctx.fillText(`Koin: ${state.coins[rival.id]}`, x + 28, cy + 62);
    const rack = state.rack[rival.id];
    ctx.font = font(18, false);
    ctx.fillText(rack.length ? `Huruf: ${rack.join(' ')}` : 'Huruf: —', x + 28, cy + 92);
    ctx.font = font(16, false);
    ctx.fillText(state.lot && state.lot.leader === rival.id ? '▶ Memimpin lot ini' : '', x + 28, cy + 122);
    cy += 166;
  }
}

// Panel pemain (kanan) di fase lelang.
function playerPanel(ctx, state) {
  const x = 968, y = 84, w = 296, h = 400;
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(24);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('HURUFKU', x + 18, y + 36);
  ctx.font = font(20, false);
  ctx.fillStyle = COLORS.muted;
  ctx.fillText(`Koin: ${state.coins.player}`, x + 18, y + 66);
  const rack = state.rack.player;
  if (rack.length === 0) {
    ctx.font = font(20, false);
    ctx.fillText('Belum ada huruf.', x + 18, y + 120);
    ctx.fillText('Menangkan lelang dulu!', x + 18, y + 148);
  } else {
    let tx = x + 18, ty = y + 92;
    for (const letter of rack) {
      tile(ctx, tx, ty, 56, letter);
      tx += 64;
      if (tx + 56 > x + w - 14) { tx = x + 18; ty += 64; }
    }
  }
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(18, false);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Kata butuh huruf dari', x + 18, y + 350);
  ctx.fillText('lelang — tawar dengan bijak.', x + 18, y + 374);
}

// Panel lot tengah di fase lelang.
function lotPanel(ctx, state) {
  const x = 328, y = 84, w = 624, h = 400;
  ctx.fillStyle = COLORS.panel2;
  rr(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(26);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`LOT ${state.lotIndex + 1} / ${LOT_COUNT}`, x + w / 2, y + 44);
  // Huruf besar di tengah.
  ctx.fillStyle = COLORS.white;
  rr(ctx, x + w / 2 - 90, y + 66, 180, 180, 20);
  ctx.fill();
  ctx.strokeStyle = COLORS.goldDark;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(130);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.lot.letter, x + w / 2, y + 158);
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(20, false);
  ctx.fillText(`Poin huruf: ${LETTER_POINTS[state.lot.letter] ?? 0}`, x + w / 2, y + 268);
  // Harga + pemimpin.
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(44);
  ctx.fillText(`Harga: ${state.lot.price} koin`, x + w / 2, y + 322);
  const leader = state.lot.leader;
  const leaderName = leader === 'player' ? 'Kamu memimpin!' : leader ? `${RIVALS.find((r) => r.id === leader).name} memimpin!` : 'Belum ada penawar.';
  ctx.fillStyle = leader === 'player' ? COLORS.green : leader ? COLORS.red : COLORS.muted;
  ctx.font = font(24);
  ctx.fillText(leaderName, x + w / 2, y + 360);
}

// Log lelang (bawah tengah).
function logPanel(ctx, state) {
  const x = 328, y = 500, w = 624, h = 96;
  ctx.fillStyle = 'rgba(255,246,224,0.92)';
  rr(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(17, false);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const lines = state.log.slice(-4);
  lines.forEach((line, i) => ctx.fillText(line, x + 16, y + 26 + i * 20));
}

// Layar judul + cara main.
function drawTitle(ctx, state, hits) {
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, state);
  const x = 190, y = 100, w = 900, h = 470;
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.fillStyle = COLORS.goldDark;
  ctx.font = font(64);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('LELANG KATA', W / 2, y + 92);
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(26, false);
  ctx.fillText('Lelang huruf, eja kata, kalahkan rival!', W / 2, y + 132);
  const rules = [
    '1.  Tiap ronde, 7 huruf dilelang satu per satu.',
    '2.  Tawar dengan koinmu melawan Rani & Bimo.',
    '3.  Eja kata valid dari huruf yang kamu menangkan.',
    '4.  Kata panjang & huruf langka = skor besar. Sisa koin = bonus.',
  ];
  ctx.font = font(22, false);
  ctx.textAlign = 'left';
  rules.forEach((r, i) => ctx.fillText(r, x + 70, y + 190 + i * 36));
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(19, false);
  ctx.fillText('Kontrol: klik tombol, atau B = tawar · P = lewat · Enter = kirim kata', x + 70, y + 348);
  button(ctx, hits, 'start', W / 2 - 160, y + 380, 320, 64, '▶  MULAI LELANG', COLORS.gold, COLORS.ink, 28);
}

// Layar lelang.
function drawAuction(ctx, state, hits) {
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, state);
  rivalsPanel(ctx, state);
  lotPanel(ctx, state);
  playerPanel(ctx, state);
  logPanel(ctx, state);
  const canBid = state.coins.player >= state.lot.price + 5;
  button(ctx, hits, 'bid', 328, 612, 300, 72, `TAWAR +5  (B)`, canBid ? COLORS.green : '#8A9A92', COLORS.white, 26);
  button(ctx, hits, 'pass', 652, 612, 300, 72, 'LEWAT  (P)', COLORS.red, COLORS.white, 26);
  ctx.fillStyle = COLORS.white;
  ctx.font = font(18, false);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  if (state.feedback) {
    ctx.fillStyle = COLORS.gold;
    ctx.font = font(20);
    ctx.fillText(state.feedback, 328, 706);
  }
}

// Layar mengeja.
function drawSpell(ctx, state, hits) {
  const spell = state.spell;
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, state);
  // Timer.
  const x = 190, y = 92, w = 900;
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y, w, 44, 10);
  ctx.fill();
  const frac = Math.max(0, spell.secondsLeft / state.spellSeconds);
  ctx.fillStyle = frac > 0.33 ? COLORS.green : COLORS.red;
  rr(ctx, x + 6, y + 6, Math.max(12, (w - 12) * frac), 32, 8);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(22);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Waktu tersisa: ${Math.ceil(spell.secondsLeft)} detik`, x + w / 2, y + 22);
  // Kata yang sedang disusun.
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y + 64, w, 180, 16);
  ctx.fill();
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(20, false);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('KATAMU:', x + 24, y + 100);
  const word = spell.current.join('');
  let tx = x + 24, ty = y + 112;
  if (spell.current.length === 0) {
    ctx.fillStyle = COLORS.muted;
    ctx.font = font(24, false);
    ctx.fillText('Klik huruf di rak untuk menyusun kata…', tx, ty + 44);
  } else {
    spell.current.forEach((letter, i) => {
      tile(ctx, tx, ty, 76, letter, { bg: COLORS.panel2 });
      hits.push({ id: `word:${i}`, x: tx, y: ty, w: 76, h: 76 });
      tx += 86;
    });
  }
  // Pratinjau skor.
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(26);
  ctx.textAlign = 'right';
  const preview = word.length >= 3 ? wordScore(word) : 0;
  ctx.fillText(word.length >= 3 ? `Skor kata: ${preview}` : 'Skor kata: —', x + w - 24, y + 100);
  // Penjelasan skor di bawah ubin kata (mengisi panel).
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(18, false);
  ctx.textAlign = 'left';
  ctx.fillText('Skor = jumlah poin huruf · kata ≥ 5 huruf nilainya × 2', x + 24, y + 220);
  // Rak huruf.
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y + 260, w, 170, 16);
  ctx.fill();
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(20, false);
  ctx.textAlign = 'left';
  ctx.fillText('RAK HURUF (klik untuk memakai):', x + 24, y + 296);
  tx = x + 24;
  ty = y + 306;
  spell.rack.forEach((letter, i) => {
    tile(ctx, tx, ty, 72, letter);
    hits.push({ id: `rack:${i}`, x: tx, y: ty, w: 72, h: 72 });
    tx += 80;
  });
  // Bantuan: kata terpanjang yang bisa dibentuk dari semua huruf pemain.
  const allLetters = spell.rack.concat(spell.current);
  const longest = bestWord(allLetters);
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(18, false);
  ctx.textAlign = 'left';
  ctx.fillText(longest
    ? `Kata terpanjang yang bisa dibentuk dari hurufmu: ${longest.length} huruf`
    : 'Tidak ada kata yang bisa dibentuk dari hurufmu.', x + 24, y + 408);
  // Tombol + feedback + strip skor kumulatif.
  button(ctx, hits, 'submit', x + 90, y + 460, 320, 64, 'KIRIM KATA  (Enter)', COLORS.green, COLORS.white, 26);
  button(ctx, hits, 'undo', x + 490, y + 460, 320, 64, 'HAPUS HURUF', COLORS.red, COLORS.white, 26);
  if (spell.feedback) {
    ctx.fillStyle = COLORS.gold;
    ctx.font = font(22);
    ctx.textAlign = 'center';
    ctx.fillText(spell.feedback, W / 2, y + 552);
  }
  // Strip bawah: ronde + skor kumulatif + petunjuk (menutup ruang gelap).
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y + 572, w, 48, 10);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(19);
  ctx.textAlign = 'left';
  ctx.fillText(`RONDE ${state.round}/${state.totalRounds}  ·  Skor kumulatif — Kamu: ${state.totals.player} · Rani: ${state.totals.rani} · Bimo: ${state.totals.bimo}`, x + 24, y + 592);
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(15, false);
  ctx.textAlign = 'center';
  ctx.fillText('Klik huruf di kata untuk mengembalikannya ke rak  ·  M = bisu', W / 2, y + 612);
}

// Layar hasil.
function drawResult(ctx, state, hits) {
  const res = state.result;
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  topBar(ctx, state);
  const x = 190, y = 92, w = 900, h = 620;
  ctx.fillStyle = COLORS.panel;
  rr(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.fillStyle = res.rank === 1 ? COLORS.goldDark : COLORS.ink;
  ctx.font = font(52);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(res.rank === 1 ? '🏆  KAMU MENANG!' : `Peringkat #${res.rank}`, W / 2, y + 74);
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(30);
  ctx.fillText(res.playerWord ? `Katamu: ${res.playerWord}` : 'Kamu tidak mengeja kata.', W / 2, y + 122);
  ctx.font = font(24, false);
  ctx.fillText(`Skor kata: ${res.wordPoints}   +   Bonus koin: ${res.coinBonus}   =   TOTAL: ${res.playerTotal}`, W / 2, y + 164);
  // Tabel peringkat.
  ctx.font = font(24);
  ctx.textAlign = 'left';
  const ty = y + 220;
  ctx.fillText('PERINGKAT AKHIR', x + 60, ty);
  ctx.font = font(22, false);
  res.board.forEach((e, i) => {
    const rowY = ty + 40 + i * 40;
    ctx.fillStyle = e.id === 'player' ? COLORS.goldDark : COLORS.ink;
    ctx.fillText(`${i + 1}.  ${e.name}`, x + 60, rowY);
    ctx.fillText(e.word ? `"${e.word}"` : '—', x + 300, rowY);
    ctx.textAlign = 'right';
    ctx.fillText(`${e.wordScore} + ${e.coinBonus} = ${e.total}`, x + w - 60, rowY);
    ctx.textAlign = 'left';
  });
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(19, false);
  ctx.fillText('Kata panjang & huruf langka = skor besar. Sisa koin jadi bonus.', x + 60, ty + 190);
  // Blok skor kumulatif best-of-3 (mengisi panel sampai bawah).
  ctx.fillStyle = COLORS.muted;
  ctx.fillRect(x + 60, y + 436, w - 120, 2);
  ctx.fillStyle = COLORS.ink;
  ctx.font = font(22);
  ctx.textAlign = 'left';
  ctx.fillText('SKOR KUMULATIF — BEST OF 3', x + 60, y + 464);
  ctx.font = font(22, false);
  ctx.fillText(`Kamu: ${state.totals.player}   ·   Rani: ${state.totals.rani}   ·   Bimo: ${state.totals.bimo}`, x + 60, y + 492);
  const matchWinner = state.totals.player >= state.totals.rani && state.totals.player >= state.totals.bimo
    ? 'Kamu' : state.totals.rani >= state.totals.bimo ? 'Rani' : 'Bimo';
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(19, false);
  ctx.fillText(state.round < state.totalRounds
    ? `Ronde ${state.round} dari ${state.totalRounds} selesai — pemenang ditentukan setelah ronde ${state.totalRounds}.`
    : `🏆  JUARA BEST-OF-3: ${matchWinner}!`, x + 60, y + 518);
  const againLabel = state.round < state.totalRounds ? '▶  RONDE BERIKUTNYA' : '↻  MAIN LAGI';
  button(ctx, hits, 'again', W / 2 - 160, y + 540, 320, 60, againLabel, COLORS.gold, COLORS.ink, 26);
}

// Gambar utama: pilih layar sesuai fase, isi ulang daftar klik.
export function render(ctx, state, hits) {
  hits.length = 0;
  if (state.phase === 'title') drawTitle(ctx, state, hits);
  else if (state.phase === 'auction') drawAuction(ctx, state, hits);
  else if (state.phase === 'spell') drawSpell(ctx, state, hits);
  else drawResult(ctx, state, hits);
}
