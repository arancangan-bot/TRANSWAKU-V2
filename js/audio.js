// ======================================
// AUDIO SYSTEM TRANSWAKU
// ======================================

// daftar audio
const backsound = new Audio("assets/backsound.mpeg");
const perhatian = new Audio("assets/perhatian.mp3");
const waktuHabis = new Audio("assets/waktu_habis.mp3");
const layarMonitor = new Audio("assets/layar_monitor.mp3");
const petugas = new Audio("assets/petugas.mp3");
const terimaKasih = new Audio("assets/terimakasih.mp3");

// preload supaya lebih cepat diputar
[backsound, perhatian, waktuHabis, layarMonitor, petugas, terimaKasih].forEach((audio) => {
  audio.preload = "auto";
  audio.volume = 1;
});

// ======================================
// PLAY SATU AUDIO
// ======================================

function play(audio) {
  return new Promise((resolve) => {
    audio.pause();

    audio.currentTime = 0;

    const selesai = () => {
      audio.removeEventListener("ended", selesai);
      resolve();
    };

    audio.addEventListener("ended", selesai);

    audio.play().catch((err) => {
      console.error(err);
      resolve();
    });
  });
}

// ======================================
// JEDA
// ======================================

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ======================================
// PLAY PENGUMUMAN
// ======================================

export async function playPengumuman() {
  await play(backsound);

  await delay(400);

  await play(perhatian);

  await delay(300);

  await play(waktuHabis);

  await delay(300);

  await play(layarMonitor);

  await delay(300);

  await play(petugas);

  await delay(300);

  await play(terimaKasih);
}

// ======================================
// STOP SEMUA AUDIO
// ======================================

export function stopSemuaAudio() {
  [backsound, perhatian, waktuHabis, layarMonitor, petugas, terimaKasih].forEach((audio) => {
    audio.pause();

    audio.currentTime = 0;
  });
}
