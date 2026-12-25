# Bloom Studio — Laravel Rust + Inertia React + Three.js

Aplikasi *full-stack* **Bloom Studio** (*Bloom in Motion*) dibangun di atas **Laravel for Rust** (`laravel-rust`, Tokio & Axum), **Inertia.js v3**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, dan **GSAP + ScrollTrigger**.

## Struktur Utama

- `src/routes/web.rs` — Routing Rust:
  - `/` — Landing page **Bloom in Motion V2 (Refined)**
  - `/v1` — Landing page **Bloom in Motion V1 (Original Preserved)**
  - `/login`, `/register`, `/dashboard` — Fondasi Auth & Admin Dashboard (Flux UI) siap untuk katalog bunga & workspace perangkai buket
- `src/http/handlers/landing.rs` — Handler Inertia untuk `/` dan `/v1`
- `src/config/database.rs` — Konfigurasi database SQLite (default lokal tanpa server eksternal) & PostgreSQL
- `resources/js/pages/Home.tsx` & `HomeV1.tsx` — Halaman Inertia React
- `resources/js/components/` & `resources/js/components/v2/` — Scene Three.js, timeline GSAP, galeri editorial, dan modal
- `public/assets/` — Aset foto bunga & buket fotorealistik

## Menjalankan Secara Lokal

```powershell
cd D:\Project\Portofolio\bloom

# Jalankan migrasi database SQLite (pertama kali)
cargo run -- migrate

# Jalankan server Rust di port 8088 (atau port lain jika 8000 dipakai aplikasi lain)
cargo run -- serve --port 8088

# Atau saat mengedit frontend React secara aktif (server + queue + Vite HMR)
npm run dev
```

Lalu buka:
- **V2 (Refined):** `http://localhost:8088`
- **V1 (Original):** `http://localhost:8088/v1`
- **Admin Dashboard / Auth:** `http://localhost:8088/login` / `http://localhost:8088/register`
