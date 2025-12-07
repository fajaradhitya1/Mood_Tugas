// app/dashboard/page.jsx
import React from "react";
import Header from "../../components/Header"; // Kita akan buat ini di Langkah 3.1
// Import komponen lain di sini...

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Bagian 1: Header (Hello Immanuel 👋) */}
      <Header title="Hello Immanuel 👋" />

      {/* Bagian 2: Today Task & Mood Form (Baris atas) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri (Today Task) - Mengambil 2/3 lebar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Kartu Today Task Utama */}
          <div className="bg-white p-6 rounded-3xl shadow-md">
            <h2 className="text-xl font-semibold mb-2 text-purple-700">
              Today Task
            </h2>
            <p className="text-gray-500 mb-6">
              Check your daily tasks and schedules
            </p>
            <button className="bg-purple-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-purple-700 transition">
              Today's Schedule
            </button>
          </div>

          {/* Kartu Proyek (Office Project, Personal Project, Daily Study) */}
          <div className="grid grid-cols-3 gap-4">
            {/* Contoh satu kartu proyek */}
            <ProjectCard
              title="Office Project"
              tasks="25 Tasks"
              percentage={75}
              color="pink"
            />
            <ProjectCard
              title="Personal Project"
              tasks="10 Tasks"
              percentage={30}
              color="blue"
            />
            <ProjectCard
              title="Daily Study"
              tasks="50 Tasks"
              percentage={87}
              color="orange"
            />
          </div>

          {/* Bagian In Progress */}
          <div>
            <h3 className="text-xl font-semibold mb-4">In Progress 🚀</h3>
            <div className="grid grid-cols-2 gap-4">
              <TaskInProgress
                title="Grocery shopping app design"
                project="Office Project"
              />
              <TaskInProgress
                title="Uber Eats redesign challenge"
                project="Personal Project"
              />
            </div>
          </div>
        </div>

        {/* Kolom Kanan (Mood Form & Tasks Completed Chart) - Mengambil 1/3 lebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Kartu Mood Form */}
          <div className="bg-white p-6 rounded-3xl shadow-md">
            <h2 className="text-lg font-bold mb-4">Mood Form</h2>
            <p className="text-sm text-gray-500 mb-4">How do you feel today?</p>
            {/* Tombol Mood (Good, Neutral, Bad) */}
            <div className="flex justify-between space-x-2 mb-6">
              <MoodButton label="Good" color="yellow" />
              <MoodButton label="Neutral" color="purple" />
              <MoodButton label="Bad" color="red" />
            </div>

            <h3 className="text-sm font-semibold mb-2">Tasks Completed</h3>
            {/* Placeholder untuk grafik (Anda perlu menggunakan Chart.js atau library lain di sini) */}
            <div className="h-40 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-400">
              [Area Grafik Line]
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Komponen Pembantu (Auxiliary Components)
// --- Ini sebaiknya dibuat di file terpisah (components/...) di aplikasi nyata ---

function ProjectCard({ title, tasks, percentage, color }) {
  const colorMap = {
    pink: "bg-pink-100 text-pink-700",
    blue: "bg-blue-100 text-blue-700",
    orange: "bg-orange-100 text-orange-700",
  };
  const bgColor = colorMap[color] || "bg-gray-100 text-gray-700";

  return (
    <div
      className={`p-4 rounded-xl ${bgColor} flex justify-between items-center`}
    >
      <div>
        <h4 className="font-semibold text-base">{title}</h4>
        <p className="text-xs">{tasks}</p>
      </div>
      <div className="relative w-10 h-10">
        {/* Placeholder untuk Progress Circle */}
        <div className="w-full h-full rounded-full border-2 border-gray-300 flex items-center justify-center">
          <span className="text-xs font-bold">{percentage}%</span>
        </div>
      </div>
    </div>
  );
}

function TaskInProgress({ title, project }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <p className="text-xs text-gray-500 mb-1">{project}</p>
      <h4 className="font-medium text-sm">{title}</h4>
    </div>
  );
}

function MoodButton({ label, color }) {
  const colorMap = {
    yellow: "bg-yellow-200 text-yellow-800",
    purple: "bg-purple-200 text-purple-800",
    red: "bg-red-200 text-red-800",
  };
  const bgColor = colorMap[color] || "bg-gray-200 text-gray-800";

  return (
    <button
      className={`flex-1 ${bgColor} py-2 rounded-lg text-xs font-semibold hover:opacity-80 transition`}
    >
      {label}
    </button>
  );
}
