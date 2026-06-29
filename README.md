# TaskSpace — Persistent Productivity Tracker 🚀

TaskSpace adalah aplikasi To-Do List & Productivity Tracker modern yang dibangun menggunakan React Native dan Expo Go. Aplikasi ini dilengkapi dengan sistem penyimpanan lokal (*persistence layer*) menggunakan AsyncStorage, memastikan seluruh data tugas kamu tetap aman dan tidak hilang meskipun aplikasi ditutup total atau HP dimatikan.

---

## 🌟 Fitur Aplikasi

### 🟢 Level 1 — Fitur Wajib (Core)
- **CREATE**: Menambah tugas baru melalui input teks dengan validasi (menolak input kosong/hanya spasi).
- **READ**: Memuat data secara otomatis saat aplikasi pertama kali dibuka menggunakan kombinasi `useEffect`, `JSON.parse`, dan `setState`.
- **DELETE**: Menghapus item tugas tertentu dari daftar yang langsung tersinkronisasi ke penyimpanan lokal.
- **AsyncStorage Persistence**: Menyimpan data secara otomatis menggunakan `JSON.stringify` setiap kali ada perubahan pada daftar tugas.
- **FlatList & UI**: Menampilkan daftar tugas secara efisien dengan `keyExtractor` yang tepat, serta dilengkapi komponen *Empty State* (pesan interaktif saat daftar kosong).

### 🟡 Level 2 — Fitur Pengembangan (Dipilih 3 Fitur)
- [x] **UPDATE / Edit Teks**: Mengubah teks tugas yang sudah ada sebelum statusnya diselesaikan.
- [x] **Toggle Status Selesai**: Menandai tugas yang sudah selesai dengan visual teks dicoret (*strikethrough*) dan perubahan warna indikator.
- [x] **Dark Mode Tersimpan**: Fitur beralih ke tema gelap/terang estetis yang preferensinya tersimpan di *key* AsyncStorage terpisah, sehingga tema pilihanmu tetap aktif saat aplikasi dibuka kembali.
- [x] **Konfirmasi Hapus**: Menampilkan komponen `Alert` konfirmasi bawaan sistem sebelum benar-benar menghapus tugas untuk mencegah kehilangan data tidak sengaja.

### 🔴 Level 3 — Tantangan Bonus
- [x] **Timestamp**: Menyimpan dan menampilkan tanggal serta waktu (jam & menit) pembuatan setiap item tugas secara dinamis.

---

## 🛠️ Tech Stack & Tools
- **Framework:** React Native (Expo Go Workflow)
- **State Management:** React Hooks (`useState`, `useEffect`)
- **Data Persistence:** `@react-native-async-storage/async-storage`

---

## 📱 Tautan Aplikasi (Live Interaction)
- **Link Expo Snack:** [TEMPEL_LINK_EXPO_SNACK_KAMU_DI_SINI]
- **Link GitHub Repository:** [TEMPEL_LINK_GITHUB_REPO_KAMU_DI_SINI]

---

## 📸 Dokumentasi & Bukti Persistensi (4 Kasus Uji)

> 💡 *Catatan untuk Dosen: Jika Anda menggunakan Cara 1 (membuat folder screenshots di proyek), ubah tulisan di dalam kurung `()` menjadi `./screenshots/nama_file.jpg`. Jika menggunakan Cara 2, ganti dengan URL gambar dari fitur Issue GitHub.*

### 1. Tampilan Utama Daftar Tugas (Dark Mode Aktif)
![Daftar Tugas](https://github.com/manisha53708/tugas-praktek-12/blob/main/assets/tampilan%20awal.jpegI)

### 2. Fitur Pengembangan Level 2 (Proses Edit Teks & Alert Konfirmasi Hapus)
![Fitur Edit dan Alert](https://github.com/manisha53708/tugas-praktek-12/blob/main/assets/fitur%20level2.jpeg)

### 3. Bukti Persistensi — Sebelum Aplikasi Ditutup (Data Ditambahkan)
![Sebelum Tutup](https://github.com/manisha53708/tugas-praktek-12/blob/main/assets/sebelum.jpeg)

### 4. Bukti Persistensi — Sesudah Aplikasi Ditutup Total & Dibuka Kembali (Data Tetap Ada)
![Sesudah Buka Kembali](https://github.com/manisha53708/tugas-praktek-12/blob/main/assets/sesudah.jpeg)
