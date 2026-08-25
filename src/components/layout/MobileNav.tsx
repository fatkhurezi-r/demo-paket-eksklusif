"use client";

import { usePathname, useRouter } from "next/navigation";
import { FiHome, FiSearch, FiHeart, FiMessageCircle, FiUser } from "react-icons/fi";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { motion } from "framer-motion";

export function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useSettings();
  const t = getTranslation(language);

  // Don't show on checkout page or chat specific pages (unless we want to)
  if (pathname.includes('/checkout')) return null;

  const navItems = [
    { label: t.home, icon: FiHome, path: '/' },
    { label: t.catalog, icon: FiSearch, path: '/katalog' },
    { label: t.saved, icon: FiHeart, path: '/saved' },
    { label: t.inbox, icon: FiMessageCircle, path: '/inbox' },
    { label: t.profile, icon: FiUser, path: '/profile' }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] pb-safe">
      <div className="flex items-center justify-around">
        {navItems.map((item, index) => {
          const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
          
          return (
            <button
              key={index}
              onClick={() => router.push(item.path)}
              className="flex flex-col items-center justify-center w-full py-1.5 relative"
            >
              <div className={`text-xl mb-1 transition-colors duration-200 ${isActive ? 'text-primary' : 'text-gray-400'}`}>
                <item.icon className={isActive ? 'fill-primary/10' : ''} />
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? 'text-primary font-bold' : 'text-gray-500'}`}>
                {item.label}
              </span>
              
              {isActive && (
                <motion.div 
                  layoutId="mobileNavIndicator"
                  className="absolute -top-2 w-8 h-1 bg-primary rounded-b-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
