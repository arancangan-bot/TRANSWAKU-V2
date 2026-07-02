// ======================================
// TIMER SYSTEM
// ======================================

import { CONFIG } from "./config.js";

// ======================================
// KONVERSI SATUAN WAKTU
// ======================================

function konversiWaktu(nilai) {
  if (CONFIG.SATUAN === "detik") {
    return Number(nilai) * 1000;
  }

  return Number(nilai) * 60 * 1000;
}

// ======================================
// HITUNG STATUS
// ======================================

export function hitungStatus(data) {
  const sekarang = Date.now();

  // ======================================
  // createdAt belum tersedia dari Firestore
  // ======================================

  if (!data.createdAt) {
    return {
      status: "persiapan",
      sisa: konversiWaktu(data.durasiPersiapan),
    };
  }

  let dibuat = 0;

  // Firestore Timestamp
  if (typeof data.createdAt.toMillis === "function") {
    dibuat = data.createdAt.toMillis();
  }
  // Number (Date.now)
  else {
    dibuat = Number(data.createdAt);
  }

  const durasiPersiapan = konversiWaktu(data.durasiPersiapan);

  const durasiKunjungan = konversiWaktu(data.durasiKunjungan);

  const akhirPersiapan = dibuat + durasiPersiapan;

  const akhirKunjungan = akhirPersiapan + durasiKunjungan;

  // ======================================
  // PERSIAPAN
  // ======================================

  if (sekarang < akhirPersiapan) {
    return {
      status: "persiapan",
      sisa: akhirPersiapan - sekarang,
    };
  }

  // ======================================
  // KUNJUNGAN
  // ======================================

  if (sekarang < akhirKunjungan) {
    return {
      status: "kunjungan",
      sisa: akhirKunjungan - sekarang,
    };
  }

  // ======================================
  // SELESAI
  // ======================================

  return {
    status: "selesai",
    sisa: 0,
  };
}

// ======================================
// FORMAT TIMER
// ======================================

export function formatTimer(ms) {
  ms = Math.max(0, ms);

  const totalDetik = Math.floor(ms / 1000);

  const menit = Math.floor(totalDetik / 60);

  const detik = totalDetik % 60;

  return `${String(menit).padStart(2, "0")}:${String(detik).padStart(2, "0")}`;
}
