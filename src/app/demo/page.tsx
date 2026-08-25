"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiMonitor, FiGrid, FiCheckCircle, FiGlobe } from "react-icons/fi";

const features = {
  frontend: [
    "Tampilan beranda premium & responsif",
    "Filter & pencarian properti",
    "Fitur simpan favorit (Wishlist)",
    "Halaman katalog lengkap",
    "Multibahasa & multi-mata uang",
    "Desain mobile-first modern",
  ],
  admin: [
    "Dashboard statistik & analitik",
    "Manajemen properti (CRUD)",
    "Kelola pemesanan tamu",
    "Manajemen akun pengguna",
    "Pengaturan bisnis & notifikasi",
    "Panel kontrol terpusat",
  ],
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col font-sans">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/5 rounded-full blur-[80px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <FiGlobe className="text-white text-sm" />
          </div>
          <span className="font-bold text-white">RevTech</span>
          <span className="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400 text-xs font-bold border border-violet-500/20">DEMO</span>
        </div>
        <a href="/" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
          <FiGlobe className="text-xs" /> Kembali ke Website
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-16 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Demo Interaktif Paket Eksklusif RevTech
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold mb-5 leading-tight"
        >
          Pilih Tampilan
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            yang Ingin Anda Jelajahi
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mb-16"
        >
          Rasakan sendiri pengalaman web booking premium yang akan kami bangun untuk bisnis Anda.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* Frontend Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -4 }}
          >
            <Link href="/" className="block group relative bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/8 hover:border-violet-500/40 transition-all duration-300 text-left overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-violet-600/10 rounded-full blur-2xl group-hover:bg-violet-500/20 transition-colors" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-5 shadow-lg shadow-violet-900/40">
                  <FiMonitor className="text-white text-xl" />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-xl font-bold text-white">Tampilan Pengunjung</h2>
                </div>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  Rasakan pengalaman booking hotel, villa & resort dari sudut pandang pelanggan Anda.
                </p>

                <ul className="space-y-2 mb-7">
                  {features.frontend.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <FiCheckCircle className="text-violet-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 text-violet-400 font-bold text-sm group-hover:gap-3 transition-all">
                  Coba Sekarang <FiArrowRight />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Admin Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4 }}
          >
            <Link href="/admin" className="block group relative bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/8 hover:border-cyan-500/40 transition-all duration-300 text-left overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-600/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-5 shadow-lg shadow-cyan-900/40">
                  <FiGrid className="text-white text-xl" />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-xl font-bold text-white">Dashboard Admin</h2>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold border border-cyan-500/20">Eksklusif</span>
                </div>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  Lihat panel kontrol yang akan Anda gunakan untuk mengelola properti dan pemesanan.
                </p>

                <ul className="space-y-2 mb-7">
                  {features.admin.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <FiCheckCircle className="text-cyan-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm group-hover:gap-3 transition-all">
                  Masuk Dashboard <FiArrowRight />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-xs text-gray-600 text-center"
        >
          Ini adalah tampilan demo. Semua data bersifat simulasi untuk keperluan presentasi.
          <br />
          Tertarik? Hubungi kami di{" "}
          <a href="https://wa.me/6281290018819" className="text-violet-400 hover:underline">WhatsApp</a> atau{" "}
          <a href="mailto:revtech.id.contact@gmail.com" className="text-violet-400 hover:underline">Email</a>.
        </motion.p>
      </section>
    </div>
  );
}
