// app/mood-ratio/page.jsx
"use client"; // Diperlukan karena kita menggunakan state (useState)
import React, { useState } from "react";
import MoodRating from "../../components/MoodRating";
import Header from "../../components/Header"; // Gunakan komponen Header yang kita buat sebelumnya

export default function MoodRatioPage() {
  const [selectedMood, setSelectedMood] = useState(3); // Default ke Neutral (level 3)

  const handleMoodSelect = (level) => {
    setSelectedMood(level);
  };

  return (
    <div className="space-y-8">
      {/* Header Halaman (Mirip dengan Dashboard) */}
      <Header title="Hello Immanuel 👋" />

      {/* Konten Utama Halaman */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri (Mood Form & Notes) - Mengambil 2/3 lebar */}
        <div className="lg:col-span-2 space-y-8 bg-white p-8 rounded-3xl shadow-md">
          <h2 className="text-2xl font-bold">Mood Form</h2>
          <p className="text-gray-600 text-lg">How are you feeling?</p>

          {/* Komponen Rating Mood (1 sampai 5) */}
          <MoodRating selectedMood={selectedMood} onSelect={handleMoodSelect} />

          {/* Area Notes (Optional) */}
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-2">Notes (Optional)</h3>
            <textarea
              placeholder="Tell us why you are feeling"
              rows="4"
              className="w-full border border-gray-300 p-3 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
            ></textarea>
            <div className="text-right mt-2">
              <button className="bg-blue-500 text-white font-medium py-1 px-4 rounded-lg text-sm hover:bg-blue-600">
                Submit Note
              </button>
            </div>
          </div>

          {/* Tombol Next */}
          <button className="text-lg font-semibold text-gray-700 hover:text-purple-700 transition">
            Next
            <span className="ml-2">↓</span> {/* Tanda panah ke bawah */}
          </button>
        </div>

        {/* Kolom Kanan (Mood Overview Chart) - Mengambil 1/3 lebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Kartu Mood Overview */}
          <div className="bg-white p-6 rounded-3xl shadow-md">
            <h3 className="text-lg font-bold mb-4">Mood Overview</h3>

            {/* Placeholder Grafik Batang (Grafik Bar Chart) */}
            <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-sm text-gray-400">
              [Area Grafik Batang (T, W, Th, F, S)]
            </div>

            {/* Ringkasan Data */}
            <div className="border-t pt-4">
              <p className="text-sm font-medium">Average Mood Score</p>
              <p className="text-3xl font-bold text-purple-600">3.5</p>
              <p className="text-sm text-gray-500 mt-2">Most Frequent Mood</p>
              <p className="text-lg font-semibold">🙂 Good</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// Catatan: Pastikan Anda sudah memindahkan komponen Header ke file `components/Header.jsx`
// agar bisa digunakan di banyak halaman.
