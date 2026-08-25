"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMonitor, FiGrid, FiX, FiChevronUp, FiHome } from "react-icons/fi";

export default function DemoNavigator() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  // Jangan tampilkan di halaman /demo itu sendiri
  useEffect(() => {
    setVisible(pathname !== "/demo");
  }, [pathname]);

  if (!visible) return null;

  const isAdmin = pathname.startsWith("/admin");
  const isFrontend = !isAdmin;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="bg-gray-900 border border-white/10 rounded-2xl p-3 shadow-2xl shadow-black/40 w-56"
          >
            {/* Header */}
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 pb-2 border-b border-white/10 mb-2">
              Mode Demo
            </p>

            {/* Buttons */}
            <div className="space-y-1.5">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isFrontend
                    ? "bg-violet-600 text-white"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <FiMonitor className="shrink-0" />
                <span>Tampilan Pengunjung</span>
                {isFrontend && (
                  <span className="ml-auto text-xs bg-white/20 px-1.5 py-0.5 rounded-full">Aktif</span>
                )}
              </Link>

              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isAdmin
                    ? "bg-cyan-600 text-white"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <FiGrid className="shrink-0" />
                <span>Dashboard Admin</span>
                {isAdmin && (
                  <span className="ml-auto text-xs bg-white/20 px-1.5 py-0.5 rounded-full">Aktif</span>
                )}
              </Link>

              <div className="pt-1 border-t border-white/10 mt-1">
                <Link
                  href="/demo"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all"
                >
                  <FiHome className="shrink-0" />
                  <span>Kembali ke Halaman Demo</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.93 }}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold shadow-2xl transition-all ${
          open
            ? "bg-gray-800 text-white border border-white/10"
            : "bg-gray-900 text-white border border-white/10 hover:border-white/20"
        }`}
      >
        {open ? (
          <><FiX /> Tutup</>
        ) : (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Mode Demo
            <FiChevronUp className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </>
        )}
      </motion.button>
    </div>
  );
}
