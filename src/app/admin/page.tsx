"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome, FiGrid, FiCalendar, FiUsers, FiSettings,
  FiLogOut, FiBell, FiTrendingUp, FiDollarSign,
  FiEye, FiEdit2, FiTrash2, FiPlus, FiSearch,
  FiFilter, FiMoreVertical, FiCheck, FiX, FiMenu,
  FiChevronDown, FiArrowUp, FiArrowDown, FiMapPin, FiBriefcase
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const stats = [
  { label: "Total Properti", value: "24", change: "+3", up: true, icon: FiHome, color: "from-violet-500 to-purple-600" },
  { label: "Pemesanan Bulan Ini", value: "186", change: "+12%", up: true, icon: FiCalendar, color: "from-blue-500 to-cyan-600" },
  { label: "Pendapatan", value: "Rp 48,2 Jt", change: "+8%", up: true, icon: FiDollarSign, color: "from-emerald-500 to-teal-600" },
  { label: "Total Pengguna", value: "1.240", change: "-2%", up: false, icon: FiUsers, color: "from-orange-500 to-amber-600" },
];

const properties = [
  { id: "1", name: "Luxury Ocean View Villa", type: "Villa", location: "Bali", price: "Rp 3.500.000", status: "Aktif", rating: 4.9, bookings: 34 },
  { id: "2", name: "Modern Minimalist Hotel", type: "Hotel", location: "Jakarta", price: "Rp 1.200.000", status: "Aktif", rating: 4.7, bookings: 67 },
  { id: "3", name: "Tropical Jungle Resort", type: "Resort", location: "Ubud", price: "Rp 2.800.000", status: "Aktif", rating: 4.8, bookings: 28 },
  { id: "4", name: "Skyview Penthouse Apartment", type: "Apartemen", location: "Surabaya", price: "Rp 1.800.000", status: "Nonaktif", rating: 4.6, bookings: 12 },
  { id: "5", name: "Beachfront Paradise Villa", type: "Villa", location: "Lombok", price: "Rp 4.200.000", status: "Aktif", rating: 5.0, bookings: 21 },
];

const bookings = [
  { id: "BK-001", guest: "Andi Pratama", property: "Luxury Ocean View Villa", checkin: "20 Jun 2026", checkout: "23 Jun 2026", total: "Rp 10.500.000", status: "Dikonfirmasi" },
  { id: "BK-002", guest: "Sari Dewi", property: "Modern Minimalist Hotel", checkin: "21 Jun 2026", checkout: "22 Jun 2026", total: "Rp 1.200.000", status: "Menunggu" },
  { id: "BK-003", guest: "Budi Santoso", property: "Tropical Jungle Resort", checkin: "19 Jun 2026", checkout: "21 Jun 2026", total: "Rp 5.600.000", status: "Selesai" },
  { id: "BK-004", guest: "Maya Indira", property: "Beachfront Paradise Villa", checkin: "22 Jun 2026", checkout: "25 Jun 2026", total: "Rp 12.600.000", status: "Dikonfirmasi" },
  { id: "BK-005", guest: "Rizki Hakim", property: "Skyview Penthouse", checkin: "18 Jun 2026", checkout: "19 Jun 2026", total: "Rp 1.800.000", status: "Dibatalkan" },
];

const users = [
  { id: 1, name: "Andi Pratama", email: "andi@email.com", joined: "Jan 2026", bookings: 5, status: "Aktif" },
  { id: 2, name: "Sari Dewi", email: "sari@email.com", joined: "Feb 2026", bookings: 2, status: "Aktif" },
  { id: 3, name: "Budi Santoso", email: "budi@email.com", joined: "Mar 2026", bookings: 8, status: "Aktif" },
  { id: 4, name: "Maya Indira", email: "maya@email.com", joined: "Apr 2026", bookings: 1, status: "Nonaktif" },
  { id: 5, name: "Rizki Hakim", email: "rizki@email.com", joined: "Mei 2026", bookings: 3, status: "Aktif" },
];

const recentActivity = [
  { text: "Pemesanan baru dari Andi Pratama", time: "2 menit lalu", type: "booking" },
  { text: "Properti 'Luxury Ocean View Villa' diperbarui", time: "15 menit lalu", type: "property" },
  { text: "Pengguna baru mendaftar: Maya Indira", time: "1 jam lalu", type: "user" },
  { text: "Pemesanan BK-003 telah selesai", time: "3 jam lalu", type: "done" },
];

// ─── Status Badge ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    "Aktif": "bg-emerald-100 text-emerald-700",
    "Nonaktif": "bg-gray-100 text-gray-500",
    "Dikonfirmasi": "bg-blue-100 text-blue-700",
    "Menunggu": "bg-amber-100 text-amber-700",
    "Selesai": "bg-emerald-100 text-emerald-700",
    "Dibatalkan": "bg-red-100 text-red-600",
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${map[status] || "bg-gray-100 text-gray-500"}`}>
      {status}
    </span>
  );
};

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const navItems = [
  { key: "dashboard", label: "Dashboard", icon: FiGrid },
  { key: "properties", label: "Properti", icon: FiHome },
  { key: "bookings", label: "Pemesanan", icon: FiCalendar },
  { key: "users", label: "Pengguna", icon: FiUsers },
  { key: "settings", label: "Pengaturan", icon: FiSettings },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  const filteredProperties = properties.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* ── Sidebar ── */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 72 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative flex flex-col bg-gray-900 text-white overflow-hidden shrink-0 z-20"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10 min-h-[72px]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-purple-900/40">
            <FiBriefcase className="text-white text-lg" />
          </div>
          {sidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
              <p className="font-bold text-sm leading-tight">RevTech</p>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </motion.div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActivePage(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activePage === key
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className="text-lg shrink-0" />
              {sidebarOpen && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="whitespace-nowrap">{label}</motion.span>}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <Link href="/" className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all`}>
            <FiEye className="text-lg shrink-0" />
            {sidebarOpen && <span className="whitespace-nowrap">Lihat Website</span>}
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-900/10 transition-all">
            <FiLogOut className="text-lg shrink-0" />
            {sidebarOpen && <span className="whitespace-nowrap">Keluar</span>}
          </button>
        </div>

        {/* Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-gray-900 border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-colors z-30"
        >
          <FiChevronDown className={`text-xs transition-transform ${sidebarOpen ? "rotate-90" : "-rotate-90"}`} />
        </button>
      </motion.aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-[72px] bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-gray-900">
              {navItems.find(n => n.key === activePage)?.label || "Dashboard"}
            </h1>
            <p className="text-xs text-gray-400">Kamis, 19 Juni 2026</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Notif */}
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <FiBell className="text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-50"
                  >
                    <p className="font-bold text-sm text-gray-900 mb-3">Notifikasi Terbaru</p>
                    {recentActivity.map((a, i) => (
                      <div key={i} className="flex gap-3 py-2.5 border-b border-gray-50 last:border-0">
                        <div className="w-2 h-2 rounded-full bg-violet-500 mt-1.5 shrink-0"></div>
                        <div>
                          <p className="text-xs text-gray-700">{a.text}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Avatar */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">A</div>
              <div className="hidden md:block">
                <p className="text-sm font-bold text-gray-900 leading-tight">Admin</p>
                <p className="text-xs text-gray-400">admin@revtech.id</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">

            {/* ── DASHBOARD ── */}
            {activePage === "dashboard" && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}>
                          <s.icon className="text-white text-lg" />
                        </div>
                        <span className={`flex items-center gap-1 text-xs font-bold ${s.up ? "text-emerald-600" : "text-red-500"}`}>
                          {s.up ? <FiArrowUp /> : <FiArrowDown />} {s.change}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Recent Bookings */}
                  <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-bold text-gray-900">Pemesanan Terbaru</h2>
                      <button onClick={() => setActivePage("bookings")} className="text-xs text-violet-600 font-bold hover:underline">Lihat Semua</button>
                    </div>
                    <div className="space-y-3">
                      {bookings.slice(0, 4).map((b, i) => (
                        <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center text-violet-700 font-bold text-xs shrink-0">
                              {b.guest.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{b.guest}</p>
                              <p className="text-xs text-gray-400">{b.property.substring(0, 25)}...</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <StatusBadge status={b.status} />
                            <p className="text-xs text-gray-500 mt-1">{b.total}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activity */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h2 className="font-bold text-gray-900 mb-4">Aktivitas Terbaru</h2>
                    <div className="space-y-4">
                      {recentActivity.map((a, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="relative flex flex-col items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-violet-500 mt-1 shrink-0"></div>
                            {i < recentActivity.length - 1 && <div className="w-px flex-1 bg-gray-100 mt-1"></div>}
                          </div>
                          <div className="pb-3">
                            <p className="text-xs text-gray-700 leading-relaxed">{a.text}</p>
                            <p className="text-xs text-gray-400 mt-1">{a.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── PROPERTIES ── */}
            {activePage === "properties" && (
              <motion.div key="properties" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-5">
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                  <div className="relative flex-1 max-w-sm">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Cari properti..." className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 bg-white" />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 text-white text-sm font-bold rounded-xl hover:bg-violet-700 transition-colors shadow-lg shadow-violet-500/20">
                    <FiPlus /> Tambah Properti
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {["Nama Properti", "Tipe", "Lokasi", "Harga/malam", "Rating", "Pemesanan", "Status", "Aksi"].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredProperties.map((p, i) => (
                        <motion.tr key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-3">
                            <p className="text-sm font-semibold text-gray-900 max-w-[200px] truncate">{p.name}</p>
                          </td>
                          <td className="px-4 py-3"><span className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full font-bold">{p.type}</span></td>
                          <td className="px-4 py-3 text-sm text-gray-500 flex items-center gap-1"><FiMapPin className="text-xs" />{p.location}</td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-900">{p.price}</td>
                          <td className="px-4 py-3">
                            <span className="flex items-center gap-1 text-sm font-bold text-amber-500"><FaStar className="text-xs" />{p.rating}</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{p.bookings}x</td>
                          <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                          <td className="px-4 py-3">
                            <div className="flex gap-1">
                              <button className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors"><FiEdit2 className="text-xs" /></button>
                              <button className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors"><FiTrash2 className="text-xs" /></button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ── BOOKINGS ── */}
            {activePage === "bookings" && (
              <motion.div key="bookings" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-5">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Menunggu", value: 1, color: "bg-amber-500" },
                    { label: "Dikonfirmasi", value: 2, color: "bg-blue-500" },
                    { label: "Selesai", value: 1, color: "bg-emerald-500" },
                  ].map((s, i) => (
                    <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                      <div className={`w-3 h-10 rounded-full ${s.color}`}></div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                        <p className="text-xs text-gray-400">{s.label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="font-bold text-gray-900">Semua Pemesanan</h2>
                  </div>
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {["ID", "Tamu", "Properti", "Check-in", "Check-out", "Total", "Status", "Aksi"].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {bookings.map((b, i) => (
                        <motion.tr key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-3 text-xs font-mono text-gray-500">{b.id}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900">{b.guest}</td>
                          <td className="px-4 py-3 text-sm text-gray-500 max-w-[160px] truncate">{b.property}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{b.checkin}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">{b.checkout}</td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-900">{b.total}</td>
                          <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                          <td className="px-4 py-3">
                            <div className="flex gap-1">
                              <button className="w-7 h-7 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 flex items-center justify-center transition-colors"><FiCheck className="text-xs" /></button>
                              <button className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors"><FiX className="text-xs" /></button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ── USERS ── */}
            {activePage === "users" && (
              <motion.div key="users" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-5">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100">
                    <h2 className="font-bold text-gray-900">Daftar Pengguna Terdaftar</h2>
                  </div>
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {["#", "Nama", "Email", "Bergabung", "Total Booking", "Status", "Aksi"].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {users.map((u, i) => (
                        <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-3 text-sm text-gray-400">{u.id}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center text-violet-700 font-bold text-xs">{u.name.charAt(0)}</div>
                              <span className="text-sm font-semibold text-gray-900">{u.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">{u.email}</td>
                          <td className="px-4 py-3 text-sm text-gray-500">{u.joined}</td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-900">{u.bookings}x</td>
                          <td className="px-4 py-3"><StatusBadge status={u.status} /></td>
                          <td className="px-4 py-3">
                            <button className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"><FiMoreVertical className="text-xs" /></button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ── SETTINGS ── */}
            {activePage === "settings" && (
              <motion.div key="settings" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="max-w-2xl space-y-5">
                {[
                  { title: "Informasi Bisnis", fields: ["Nama Perusahaan", "Email Bisnis", "Nomor WhatsApp", "Alamat"] },
                  { title: "Pengaturan Notifikasi", fields: ["Email pemesanan baru", "Email pembatalan", "Notifikasi pengguna baru"] },
                ].map((section, si) => (
                  <div key={si} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h2 className="font-bold text-gray-900 mb-4">{section.title}</h2>
                    <div className="space-y-3">
                      {section.fields.map((field, fi) => (
                        <div key={fi} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                          <span className="text-sm text-gray-600">{field}</span>
                          {si === 1 ? (
                            <div className="w-10 h-5 bg-violet-500 rounded-full flex items-center justify-end px-1 cursor-pointer">
                              <div className="w-3.5 h-3.5 bg-white rounded-full shadow"></div>
                            </div>
                          ) : (
                            <input className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500/20 w-48" placeholder={`Isi ${field}...`} />
                          )}
                        </div>
                      ))}
                    </div>
                    {si === 0 && (
                      <button className="mt-4 px-4 py-2 bg-violet-600 text-white text-sm font-bold rounded-xl hover:bg-violet-700 transition-colors">Simpan Perubahan</button>
                    )}
                  </div>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
