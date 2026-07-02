// ======================================
// AUDIO SYSTEM
// ======================================

// Semua audio menggunakan file lokal
const backsound = new Audio("assets/backsound.mpeg");
const perhatian = new Audio("assets/perhatian.mp3");
const waktuHabis = new Audio("assets/waktu_habis.mp3");
const layarMonitor = new Audio("assets/layar_monitor.mp3");
const petugas = new Audio("assets/petugas.mp3");
const terimaKasih = new Audio("assets/terimakasih.mp3");

// ======================================
// PRELOAD
// ======================================

[backsound, perhatian, waktuHabis, layarMonitor, petugas, terimaKasih].forEach((audio) => {
  audio.preload = "auto";
  audio.volume = 1;
});

// ======================================
// PLAY SATU AUDIO
// ======================================

function playAudio(audio) {
  return new Promise((resolve) => {
    audio.pause();

    audio.currentTime = 0;

    const selesai = () => {
      audio.removeEventListener("ended", selesai);

      resolve();
    };

    audio.addEventListener("ended", selesai);

    audio.play().catch((err) => {
      console.error("Audio gagal diputar :", err);

      resolve();
    });
  });
}

// ======================================
// PLAY SEMUA PENGUMUMAN
// ======================================

export async function playPengumuman() {
  // Nada dering
  await playAudio(backsound);

  // Jeda
  await delay(300);

  // Perhatian
  await playAudio(perhatian);

  await delay(250);

  // Waktu habis
  await playAudio(waktuHabis);

  await delay(250);

  // Layar monitor
  await playAudio(layarMonitor);

  await delay(250);

  // Petugas
  await playAudio(petugas);

  await delay(250);

  // Terima kasih
  await playAudio(terimaKasih);
}

// ======================================
// DELAY
// ======================================

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// ======================================
// STOP SEMUA AUDIO
// ======================================

export function stopSemuaAudio() {
  const semuaAudio = [backsound, perhatian, waktuHabis, layarMonitor, petugas, terimaKasih];

  semuaAudio.forEach((audio) => {
    audio.pause();

    audio.currentTime = 0;
  });
}
