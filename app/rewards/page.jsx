// app/rewards/page.jsx
import React from "react";
import Header from "../../components/Header";
import RewardBadge from "../../components/RewardBadge";

// Data Dummy untuk Lencana
const badges = [
  {
    title: "First Step",
    description: "Complete your first project successfully.",
    icon: "🏆",
    isAchieved: true,
  },
  {
    title: "Mood Master",
    description: "Log your mood 7 days in a row.",
    icon: "✨",
    isAchieved: true,
  },
  {
    title: "Daily Driver",
    description: "Complete 10 tasks in a single day.",
    icon: "🚀",
    isAchieved: false,
  },
  {
    title: "Zen Seeker",
    description: "Maintain a Mood Score above 4.0 for a month.",
    icon: "🧘",
    isAchieved: false,
  },
];

export default function RewardsPage() {
  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <Header title="Your Rewards" />

      {/* Konten Utama (Mirip dengan Content Area di screenshot awal) */}
      <div className="bg-white p-8 rounded-3xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-purple-700">
          Reward Badges
        </h2>
        <p className="text-gray-600 mb-8">
          Raih lencana dengan menyelesaikan tugas dan mencapai target mood Anda!
        </p>

        {/* Grid untuk menampilkan Lencana */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <RewardBadge
              key={index}
              title={badge.title}
              description={badge.description}
              icon={badge.icon}
              isAchieved={badge.isAchieved}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
