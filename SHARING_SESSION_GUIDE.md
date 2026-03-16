# 🎙️ Panduan Sharing Session: Mastering TanStack Query

Dokumen ini adalah panduan lengkap (presenter notes) untuk membawakan materi sharing session tentang TanStack Query kepada tim Front End Developer. 

Aplikasi eksplorasi yang telah dibangun di repository ini (Module 01 - 18) akan menjadi alat peraga utama selama presentasi.

---

## 📅 Agenda (Estimasi Waktu: 60 - 90 Menit)

1. **Kenapa TanStack Query? (10 menit)**
2. **Core Concepts: The Basics (20 menit)**
3. **Senjata Menengah: Intermediate Features (20 menit)**
4. **Advanced Magic: UX Enhancement (15 menit)**
5. **Kesimpulan & Tanya Jawab (10 menit)**

---

## 📝 Detail Presentasi

### 1. Kenapa TanStack Query? (10 Menit)
*Arahkan audiens ke halaman **Home** aplikasi.*

**Poin Pembicaraan:**
- **Problem:** Tanyakan ke tim, "Siapa yang masih pakai `useEffect` + `useState` (loading, data, error) buat fetch data API?"
- Tunjukkan betapa repetitifnya kode tradisional tersebut (tunjukkan block kode di halaman Home).
- **The Game Changer:** TanStack Query BUKAN sekadar library fetching (seperti Axios/Fetch). Dia adalah **Async State Manager**. Dia ngurusin *server state* kita.
- **Selling Points Utama:**
  - Auto Caching (gak perlu nembak API berulang kali untuk data yang sama).
  - Background Fetching (data selalu fresh tanpa mengganggu UI).
  - Optimistic Updates (UI terasa instan).
  - DevTools bawaan (sangat memudahkan debugging).

### 2. Core Concepts: The Basics (20 Menit)
*Gunakan Module 01 sampai 06.*

*   **Module 01 - Basic Query & Module 03 - Query Functions:**
    *   Tunjukkan cara pakai `useQuery`.
    *   Tekankan bahwa `queryFn` **harus** me-return Promise.
    *   Tunjukkan states yang langsung kita dapatkan: `isPending`, `error`, `data`, `isFetching`.
*   **Module 02 - Query Keys (SANGAT PENTING):**
    *   Jelaskan bahwa Query Key adalah *jantung* dari sinkronisasi cache.
    *   Tunjukkan demo interaktif: Bagaimana cache merespons saat kita mengganti ID.
    *   Ingatkan: "Perlakukan Query Keys seperti *dependency array* di `useEffect`."
*   **Module 04 - Mutations & Module 05 - Query Invalidation:**
    *   Jelaskan bedanya `useQuery` (GET data) dan `useMutation` (POST/PUT/DELETE data).
    *   **Penting:** Tunjukkan alur sakti ini: Mutate Data ➡️ Sukses ➡️ Invalidate Query Keys ➡️ Data otomatis terefresh di background!
*   **Module 06 - Important Defaults (Jebakan Pemula):**
    *   Jelaskan bahwa default `staleTime` adalah **0**. Artinya, data akan *selalu* dianggap basi dan di-refetch di background pada setiap render.
    *   Demo interaktif mengubah `staleTime` dan `gcTime` (Garbage Collection Time).

### 3. Senjata Menengah: Intermediate Features (20 Menit)
*Gunakan Module 07 sampai 10.*

*   **Module 07 - Parallel & Module 08 - Dependent Queries:**
    *   Tunjukkan gimana gampangnya bikin multiple request secara bersaman (parallel).
    *   Jelaskan cara bikin *waterfall request* (dependent) menggunakan opsi `enabled: !!userId`. (Tunjukkan demo pilih user ➡️ load project).
*   **Module 09 - Paginated Queries:**
    *   Tunjukkan masalah UX pagination tradisional (layar putih/loading setiap klik 'Next').
    *   Pamerkan sihir `placeholderData: keepPreviousData`. Layar tetap stabil menyimpan data lama sementara data halaman baru di-fetch.
*   **Module 10 - Infinite Queries:**
    *   Tunjukkan implementasi fitur "Load More" menggunakan `useInfiniteQuery`.
    *   Jelaskan konsep panggabungan data array dengan `flatMap`.

### 4. Advanced Magic: UX Enhancement (15 Menit)
*Gunakan Module 11, 12, dan 14.*

*   **Module 12 - Prefetching (WOW Factor):**
    *   Tunjukkan demo hover. User baru *nge-hover* cursor di atas list post, datanya sudah diam-diam di-fetch.
    *   Saat user klik, transisinya **100% INSTAN**. Ini rahasia aplikasi yang terasa sangat cepat.
*   **Module 11 - Optimistic Updates:**
    *   Jelaskan bahwa kadang kita gak perlu nunggu server bilang "OK" untuk mengupdate UI (contoh: nge-like postingan, nge-centang todo list).
    *   Tunjukkan demo klik todo list yang langsung berubah tanpa loading. (Tunjukkan juga konsep 'rollback' jika ternyata request REST-nya gagal).
*   **Module 18 - DevTools 🌸:**
    *   Buka DevTools dari icon pojok kiri bawah.
    *   Tunjukkan kepada tim "dapur" dari TanStack. Perlihatkan isi cache, status query (stale, fresh, inactive), dan cara men-trigger refetch secara manual untuk debugging.

### 5. Kesimpulan & Tanya Jawab (10 Menit)

**Takeaways untuk Tim:**
1.  **Mulai Bertahap:** Jangan langsung migrasikan semua endpoint. Coba satu fitur dulu (misalnya table list API) dengan `useQuery`.
2.  **Pahami Stale vs Cache:** Ingat kalau cache saja tidak menahan fetching. `staleTime` lah yang menahan fetching.
3.  **Jaga Query Keys Tetap Rapi:** Gunakan konsep *factory pattern* untuk string query key agar konsisten di seluruh aplikasi.

---

## 🛠️ Persiapan Sebelum Presentasi

Pastikan kedua server (Frontend dan Backend Data) berjalan sebelum presentasi dimulai:

1. Buka Terminal 1, jalankan JSON Server:
   ```bash
   npm run server
   ```
2. Buka Terminal 2, jalankan Vite Frontend:
   ```bash
   npm run dev
   ```
3. Buka aplikasi di `http://localhost:5173`.
4. Pastikan DevTools TanStack Query (logo bunga/TanStack di pojok kiri bawah) sudah muncul.

Selamat memandu Sharing Session! Anda pasti akan memukau tim! 🚀
