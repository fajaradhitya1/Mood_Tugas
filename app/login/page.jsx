// app/login/page.jsx
import React from "react";

// Komponen Input Kustom untuk Login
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
    Login with {service}
  </button>
);

export default function LoginPage() {
  return (
    // Kontainer Utama: Mengambil seluruh tinggi layar (min-h-screen)
    // dan membagi dua kolom: Ilustrasi (kiri) dan Formulir (kanan)
    <div className="flex min-h-screen bg-gray-50">
      {/* Kolom Kiri: Ilustrasi & Timbangan Mood */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-purple-100 p-10">
        <div className="text-center">
          {/* Ilustrasi Timbangan Mood (Ganti dengan gambar Anda jika ada) */}
          <div className="w-96 h-96 relative mx-auto">
            <img
              src="https://via.placeholder.com/400x400.png?text=Mood+Ratio+Scale"
              alt="Mood Ratio Illustration"
              className="rounded-full shadow-2xl"
            />
            <div className="absolute inset-0 flex items-center justify-center text-7xl">
              {/* Placeholder untuk ikon mood di timbangan */}
              <span className="mr-8">😠</span>
              <span className="ml-8">😊</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold mt-8 text-purple-800">
            Track Your Mood, Plan Your Day
          </h2>
        </div>
      </div>

      {/* Kolom Kanan: Formulir Login */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold mb-2">Welcome to</h1>
          <h2 className="text-3xl font-bold text-purple-700 mb-10">
            Mood Ratio Planner
          </h2>

          {/* Tombol Login Sosial */}
          <SocialButton service="Google" icon="🇬" />
          <SocialButton service="Facebook" icon="🇫" />

          {/* Divider 'OR' */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Formulir Input */}
          <AuthInput placeholder="Email" icon="📧" />

          {/* Input Password dengan ikon mata (Ganti dengan ikon mata dari library seperti Heroicons) */}
          <div className="relative mb-6">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔒
            </div>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
            />
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer">
              👁️
            </span>
          </div>

          {/* Opsi Remember Me & Forgot Password */}
          <div className="flex justify-between items-center text-xs mb-8">
            <label className="flex items-center text-gray-600">
              <input
                type="checkbox"
                className="mr-2 text-purple-600 focus:ring-purple-500 rounded"
              />
              Remember me
            </label>
            <a href="#" className="text-purple-600 hover:underline font-medium">
              Forgot Password?
            </a>
          </div>

          {/* Tombol Login */}
          <button className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl hover:bg-purple-700 transition mb-6">
            Login
          </button>

          {/* Link Register */}
          <p className="text-center text-sm text-gray-600">
            Don't have an account?
            <a
              href="/register"
              className="text-purple-600 hover:underline font-bold ml-1"
            >
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
