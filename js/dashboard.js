// ======================================
// IMPORT
// ======================================

import { listenAntrian, hapusData, hapusSemuaData, updateVoicePlayed } from "./firebase.js";

import { hitungStatus, formatTimer } from "./timer.js";

import { playAlarmSekali, stopAlarm, suaraWaktuHabis } from "./audio.js";

// ======================================
// ELEMENT
// ======================================

const tabel = document.getElementById("tabelData");

const btnHapusSemua = document.getElementById("btnHapusSemua");

const overlay = document.getElementById("fullscreenOverlay");

const overlayNomor = document.getElementById("overlayNomor");

const overlayNama = document.getElementById("overlayNamaPengunjung");

const overlayWbp = document.getElementById("overlayNamaWBP");

// ======================================

let dataRealtime = [];

// supaya tidak dipanggil berkali-kali
let sedangMengumumkan = false;

// ======================================
// BADGE STATUS
// ======================================

function badge(status) {
  switch (status) {
    case "persiapan":
      return `<span class="merah">🟡 Persiapan</span>`;

    case "kunjungan":
      return `<span class="hijau">🟢 Waktu Kunjungan</span>`;

    case "selesai":
      return `<span class="merah">🔴 Waktu Habis</span>`;

    default:
      return status;
  }
}

// ======================================
// RENDER
// ======================================

function render() {
  tabel.innerHTML = "";

  if (dataRealtime.length === 0) {
    tabel.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;padding:30px;">
          Belum ada data kunjungan
        </td>
      </tr>
    `;
    return;
  }

  // urutkan berdasarkan nomor antrian
  dataRealtime.sort((a, b) => a.nomor - b.nomor);

  dataRealtime.forEach((item) => {
    const timer = hitungStatus(item);

    // ======================================
    // TIMER HABIS
    // ======================================

    if (timer.status === "selesai" && item.voicePlayed === false && !sedangMengumumkan) {
      sedangMengumumkan = true;

      overlay.style.display = "flex";

      overlayNomor.textContent = item.nomor;

      overlayNama.textContent = "Pengunjung : " + item.nama;

      overlayWbp.textContent = "WBP : " + item.wbp;

      (async () => {
        // Alarm
        await playAlarmSekali();

        // Voice
        await suaraWaktuHabis(item);

        // Tunggu 3 detik setelah voice selesai
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Tutup overlay
        tutupOverlay();

        // Update Firebase
        await updateVoicePlayed(item.id);

        sedangMengumumkan = false;
      })();
    }

    // ======================================
    // STATUS
    // ======================================

    let statusHTML = "";

    if (timer.status === "selesai") {
      statusHTML = badge("selesai");
    } else {
      statusHTML = `
        ${badge(timer.status)}
        <br>
        <strong>${formatTimer(timer.sisa)}</strong>
      `;
    }

    tabel.innerHTML += `
      <tr>

        <td style="text-align:center;">
          ${item.nomor}
        </td>

        <td>
          ${item.nama}
        </td>

        <td>
          ${item.wbp}
        </td>

        <td>
          ${statusHTML}
        </td>

        <td>

        <div class="aksi-container">

            <button
            class="btn-panggil"
            data-id="${item.id}">
            🔊 Mulai Ulang
            </button>

            <button
            class="btn-hapus-satu"
            data-id="${item.id}">
            🗑️ Hapus
            </button>

        </div>

        </td>

      </tr>
    `;
  });
}

// ======================================
// MULAI DASHBOARD
// ======================================

export function mulaiDashboard() {
  listenAntrian((data) => {
    dataRealtime = data;

    render();
  });

  setInterval(render, 1000);
}

// ======================================
// HAPUS SATU
// ======================================

document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-hapus-satu")) return;

  if (!confirm("Hapus data ini?")) return;

  await hapusData(e.target.dataset.id);
});

document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("btn-panggil")) return;

  const id = e.target.dataset.id;

  const item = dataRealtime.find((x) => x.id === id);

  if (!item) return;

  overlay.style.display = "flex";

  overlayNomor.textContent = item.nomor;

  overlayNama.textContent = "Pengunjung : " + item.nama;

  overlayWbp.textContent = "WBP : " + item.wbp;

  await playAlarmSekali();

  await suaraWaktuHabis(item);

  await new Promise((resolve) => setTimeout(resolve, 3000));

  overlay.style.display = "none";
});

// ======================================
// HAPUS SEMUA
// ======================================

btnHapusSemua.addEventListener("click", async () => {
  if (!confirm("Hapus semua data?")) return;

  await hapusSemuaData();
});

// ======================================
// TUTUP OVERLAY OTOMATIS
// ======================================

function tutupOverlay() {
  overlay.style.display = "none";
}
