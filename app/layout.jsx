// app/layout.jsx
// Pastikan Anda telah menjalankan: npm install next-themes (jika menggunakan tema)
// dan pastikan '../components/Sidebar' adalah path yang benar ke file Sidebar.jsx Anda

import "./globals.css"; // Wajib di-import untuk menyertakan Tailwind CSS
import Sidebar from "../components/Sidebar"; // Komponen Sidebar Anda

// Import untuk App Router (gunakan 'use client' jika Anda ingin menggunakan usePathname)
// import { usePathname } from 'next/navigation';

export default function RootLayout({ children }) {
  // --- LOGIKA UNTUK MENYEMBUNYIKAN SIDEBAR ---
  // Di aplikasi Next.js nyata, Anda perlu mengubah komponen ini menjadi 'use client'
  // dan menggunakan const pathname = usePathname();
  // Kemudian Anda bisa menentukan apakah Sidebar harus ditampilkan:
  // const hideSidebar = pathname === '/login' || pathname === '/register';

  const hideSidebar = false; // Saat ini kita set FALSE agar Sidebar selalu tampil di halaman dashboard

  return (
    <html lang="id">
      <body>
        {/* Kontainer Flex utama untuk menempatkan Sidebar dan Konten berdampingan */}
        <div className="flex min-h-screen bg-gray-50">
          {/* 1. Sidebar */}
          {/* Sidebar hanya ditampilkan jika hideSidebar adalah FALSE */}
          {!hideSidebar && <Sidebar />}

          {/* 2. Konten Halaman */}
          {/* Main akan mengambil sisa ruang yang ada (flex-1) */}
          <main className={`flex-1 ${!hideSidebar ? "p-8" : ""}`}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

// Catatan: Jika Anda ingin menggunakan Next.js App Router Hook seperti `usePathname()`
// untuk mendeteksi apakah Sidebar harus disembunyikan, Anda harus mengubah
// RootLayout menjadi komponen Client Component, yang tidak disarankan
// untuk Layout Root. Solusi yang lebih baik adalah menggunakan
// *Nested Layouts* atau *Conditional Rendering* pada komponen
// `Sidebar` itu sendiri.
