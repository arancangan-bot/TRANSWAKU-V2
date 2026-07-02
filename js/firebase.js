// =====================================
// FIREBASE
// =====================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

import { getFirestore, collection, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, orderBy, getDocs, writeBatch } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// =====================================
// KONFIGURASI FIREBASE
// =====================================

const firebaseConfig = {
  apiKey: "AIzaSyBsos9OqujXvezT7YmVLzpCssyup9tBduc",
  authDomain: "ruang-kunjungan.firebaseapp.com",
  projectId: "ruang-kunjungan",
  storageBucket: "ruang-kunjungan.firebasestorage.app",
  messagingSenderId: "1070275298561",
  appId: "1:1070275298561:web:c74c42680e7fded17e8700",
};

// =====================================
// INISIALISASI FIREBASE
// =====================================

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

// =====================================
// COLLECTION
// =====================================

const antrianRef = collection(db, "antrian");

// =====================================
// TAMBAH ANTRIAN
// =====================================

export async function tambahAntrian(data) {
  return await addDoc(antrianRef, data);
}

// =====================================
// LISTENER REALTIME
// =====================================

export function listenAntrian(callback) {
  const q = query(antrianRef, orderBy("createdAt", "asc"));

  return onSnapshot(q, (snapshot) => {
    const data = [];

    snapshot.forEach((item) => {
      data.push({
        id: item.id,

        ...item.data(),
      });
    });

    callback(data);
  });
}

// =====================================
// UPDATE DATA
// =====================================

export async function updateData(id, data) {
  return await updateDoc(doc(db, "antrian", id), data);
}

// =====================================
// HAPUS SATU DATA
// =====================================

export async function hapusData(id) {
  return await deleteDoc(doc(db, "antrian", id));
}

// =====================================
// HAPUS SEMUA DATA
// =====================================

export async function hapusSemuaData() {
  const snapshot = await getDocs(antrianRef);

  const batch = writeBatch(db);

  snapshot.forEach((item) => {
    batch.delete(item.ref);
  });

  await batch.commit();
}

// =====================================
// AMBIL SEMUA DATA
// =====================================

export async function getSemuaData() {
  const q = query(antrianRef, orderBy("createdAt", "asc"));

  return await getDocs(q);
}

// =====================================
// HITUNG JUMLAH ANTRIAN
// =====================================

export async function getJumlahAntrian() {
  const snapshot = await getDocs(antrianRef);

  return snapshot.size;
}

// =====================================
// UPDATE VOICE PLAYED
// =====================================

export async function updateVoicePlayed(id) {
  return await updateDoc(doc(db, "antrian", id), {
    voicePlayed: true,
  });
}
