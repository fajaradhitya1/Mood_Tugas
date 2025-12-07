"use client";
// components/Sidebar.jsx
import React from "react";
import Link from "next/link";
// import { usePathname } from 'next/navigation'; // UNCOMMENT ini jika sudah menggunakan 'use client' dan Next.js App Router

// Definisikan item navigasi Anda
const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "🏠" },
  { name: "Mood Ratio", href: "/mood-ratio", icon: "😊" },
  { name: "Today's Tasks", href: "/today-tasks", icon: "📝" },
  { name: "Add Project", href: "/add-project", icon: "➕" },
  { name: "Rewards", href: "/rewards", icon: "🎁" },
];

export default function Sidebar() {
  // const activePath = usePathname(); // Gunakan ini di aplikasi nyata
  const activePath = "/dashboard"; // Ganti ini untuk melihat tampilan active sementara

  return (
    <aside className="w-64 bg-white shadow-lg border-r border-gray-200 min-h-screen flex flex-col justify-between">
      <div className="p-4">
        {/* Logo/Nama Aplikasi di bagian atas */}
        <h1 className="text-2xl font-bold text-purple-700 mb-6">
          Mood Planner
        </h1>

        {/* Daftar Navigasi */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center p-3 rounded-lg text-sm font-medium transition-colors
                ${
                  item.href === activePath
                    ? "bg-purple-100 text-purple-700" // Gaya Aktif
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900" // Gaya Normal/Hover
                }
              `}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Bagian Bawah Sidebar (Upgrade dan Profil) */}
      <div className="p-4 border-t border-gray-100">
        {/* Kotak Upgrade */}
        <div className="bg-purple-600 text-white p-3 rounded-xl mb-4 text-center">
          <p className="text-xs font-semibold">
            Upgrade to PRO to get access all features!
          </p>
          <button className="mt-2 bg-white text-purple-600 text-xs font-bold py-1 px-3 rounded-lg hover:bg-gray-100">
            Get Pro Now!
          </button>
        </div>

        {/* Informasi Pengguna */}
        <div className="flex items-center text-sm">
          {/* Ganti 'N' dengan gambar profil */}
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-3">
            <span className="text-xs font-bold">I</span>
          </div>
          <div>
            <p className="font-semibold">Immanuel</p>
            <p className="text-xs text-gray-500">Project Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
