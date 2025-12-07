// app/register/page.jsx
import React from "react";
// Anda bisa menggunakan kembali AuthInput dan SocialButton dari LoginPage
// (sebaiknya dibuat komponen terpisah di folder components/ jika ingin reuse yang bersih)

// Komponen Input Kustom untuk Register
const AuthInput = ({ placeholder, type = "text", icon }) => (
  <div className="relative mb-4">
    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
      {icon}
    </div>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
    />
  </div>
);

// Komponen Tombol Sosial
const SocialButton = ({ service, icon }) => (
  <button className="w-full flex items-center justify-center bg-white border border-gray-300 text-gray-700 py-3 rounded-xl shadow-sm hover:bg-gray-50 transition mb-3">
    <span className="mr-3 text-lg">{icon}</span>
    Register with {service}
  </button>
);

export default function RegisterPage() {
  return (
    // Struktur Halaman Mirip dengan Login
    <div className="flex min-h-screen bg-gray-50">
      {/* Kolom Kiri: Ilustrasi & Timbangan Mood */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-purple-100 p-10">
        <div className="text-center">
          {/* Ilustrasi Timbangan Mood (Placeholder) */}
          <div className="w-96 h-96 relative mx-auto">
            <img
              src="https://via.placeholder.com/400x400.png?text=Start+Your+Mood+Journey"
              alt="Mood Ratio Illustration"
              className="rounded-full shadow-2xl"
            />
            <div className="absolute inset-0 flex items-center justify-center text-7xl text-purple-700 font-bold">
              ✨
            </div>
          </div>
          <h2 className="text-2xl font-bold mt-8 text-purple-800">
            Track Your Mood, Plan Your Day
          </h2>
        </div>
      </div>

      {/* Kolom Kanan: Formulir Register */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold mb-2">Create Your</h1>
          <h2 className="text-3xl font-bold text-purple-700 mb-10">
            Mood Planner Account
          </h2>

          {/* Tombol Register Sosial */}
          <SocialButton service="Google" icon="🇬" />
          <SocialButton service="Facebook" icon="🇫" />

          {/* Divider 'OR' */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Formulir Input Register */}
          <AuthInput placeholder="Username / Full Name" icon="👤" />
          <AuthInput placeholder="Email" icon="📧" />

          <div className="relative mb-4">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔒
            </div>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>

          {/* Konfirmasi Password */}
          <div className="relative mb-8">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔒
            </div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>

          {/* Tombol Register */}
          <button className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl hover:bg-purple-700 transition mb-6">
            Register Account
          </button>

          {/* Link Login */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?
            <a
              href="/login"
              className="text-purple-600 hover:underline font-bold ml-1"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
