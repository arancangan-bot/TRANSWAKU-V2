// ======================================
// AUDIO SYSTEM
// ======================================

let alarm = new Audio("assets/backsound.mpeg");

alarm.loop = true;

alarm.volume = 1;

// ======================================
// PLAY ALARM
// ======================================

export function playAlarm() {
  alarm.currentTime = 0;

  alarm.play().catch((err) => {
    console.log("Audio gagal diputar :", err);
  });
}

// ======================================
// STOP ALARM
// ======================================

export function stopAlarm() {
  alarm.pause();

  alarm.currentTime = 0;
}

// ======================================
// VOICE ANNOUNCEMENT
// ======================================

export function suaraWaktuHabis(data) {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve();
      return;
    }

    const text = `
      Perhatian.
      Waktu kunjungan telah habis.
      Nomor antrian ${data.nomor}.
      Atas nama ${data.nama}.
      Warga binaan ${data.wbp}.
      Silakan petugas mengarahkan pengunjung keluar ruang kunjungan.
    `;

    const suara = new SpeechSynthesisUtterance(text);

    suara.lang = "id-ID";
    suara.rate = 0.9;
    suara.pitch = 1;
    suara.volume = 1;

    suara.onend = () => {
      resolve();
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(suara);
  });
}

// ======================================
// PLAY ALARM SEKALI
// ======================================

export async function playAlarmSekali() {
  alarm.loop = false;

  alarm.currentTime = 0;

  try {
    await alarm.play();
  } catch (err) {
    console.log(err);
  }

  return new Promise((resolve) => {
    alarm.onended = () => {
      resolve();
    };
  });
}
