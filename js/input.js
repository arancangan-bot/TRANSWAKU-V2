// ======================================
// IMPORT
// ======================================

import { tambahAntrian, listenAntrian } from "./firebase.js";
import { CONFIG } from "./config.js";

// ======================================
// ELEMENT
// ======================================

const nomorInput = document.getElementById("nomorAntrian");
const namaInput = document.getElementById("namaPengunjung");
const wbpInput = document.getElementById("namaWbp");

const infoAntrian = document.getElementById("infoAntrian");
const notifTemp = document.getElementById("notifTemp");

const btnSimpan = document.getElementById("btnSimpan");
const btnDashboard = document.getElementById("btnDashboard");

// ======================================
// INFO JUMLAH ANTRIAN
// ======================================

listenAntrian((data) => {
  infoAntrian.innerHTML = `📊 Total Antrian Saat Ini : <b>${data.length}</b> Orang`;
});

// ======================================
// NOTIFIKASI
// ======================================

function tampilNotif(pesan, error = false) {
  notifTemp.innerHTML = "";

  const div = document.createElement("div");

  div.className = error ? "notif error" : "notif success";

  div.textContent = pesan;

  notifTemp.appendChild(div);

  setTimeout(() => {
    div.remove();
  }, 3000);
}

// ======================================
// SIMPAN DATA
// ======================================

async function simpanAntrian() {
  const nomor = nomorInput.value.trim();

  const nama = namaInput.value.trim();

  const wbp = wbpInput.value.trim();

  if (nomor === "") {
    tampilNotif("Nomor antrian wajib diisi.", true);

    nomorInput.focus();

    return;
  }

  if (nama === "") {
    tampilNotif("Nama pengunjung wajib diisi.", true);

    namaInput.focus();

    return;
  }

  if (wbp === "") {
    tampilNotif("Nama WBP wajib diisi.", true);

    wbpInput.focus();

    return;
  }

  try {
    await tambahAntrian({
      nomor: Number(nomor),

      nama,

      wbp,

      status: "persiapan",

      createdAt: Date.now(),

      durasiPersiapan: CONFIG.DURASI_PERSIAPAN,

      durasiKunjungan: CONFIG.DURASI_KUNJUNGAN,

      sudahDipanggil: false,

      voicePlayed: false,
    });

    tampilNotif("✅ Antrian berhasil ditambahkan.");

    nomorInput.value = "";
    namaInput.value = "";
    wbpInput.value = "";

    nomorInput.focus();
  } catch (err) {
    console.error(err);

    tampilNotif("Gagal menyimpan data.", true);
  }
}

// ======================================
// EVENT
// ======================================

btnSimpan.addEventListener("click", simpanAntrian);

btnDashboard.addEventListener("click", () => {
  location.href = "Jamkot0.html";
});

// ======================================
// ENTER
// ======================================

nomorInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    namaInput.focus();
  }
});

namaInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    wbpInput.focus();
  }
});

wbpInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    simpanAntrian();
  }
});

// ======================================
// FOCUS AWAL
// ======================================

nomorInput.focus();
