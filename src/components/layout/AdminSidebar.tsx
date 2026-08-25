"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaChartLine, FaListUl, FaCog, FaSignOutAlt } from "react-icons/fa";

export const AdminSidebar = () => {
  const pathname = usePathname();
  
  const navItems = [
    { name: "Overview", href: "/dashboard", icon: FaChartLine },
    { name: "Properties", href: "#", icon: FaListUl },
    { name: "Settings", href: "#", icon: FaCog },
  ];

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    window.location.href = "/admin/login";
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6 flex flex-col hidden md:flex shadow-sm z-10">
      <div className="mb-12">
        <Link href="/" className="text-2xl font-bold text-primary tracking-tight">
          RevTech.
        </Link>
        <div className="text-xs text-gray-400 mt-1 tracking-widest uppercase font-bold">Admin Panel</div>
      </div>
      
      <nav className="flex-grow space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${isActive ? "bg-primary/10 text-primary font-bold" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium"}`}
            >
              <Icon className={isActive ? "text-primary" : "text-gray-400"} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="pt-6 border-t border-gray-200 space-y-2">
        <Link href="/" className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium transition-colors">
          <FaHome className="text-gray-400" /> Kembali ke Web
        </Link>
        <button onClick={handleLogout} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 font-medium transition-colors">
          <FaSignOutAlt /> Keluar
        </button>
      </div>
    </aside>
  );
};
