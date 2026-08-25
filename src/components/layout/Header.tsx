"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserCircle, FaBell, FaTimes } from "react-icons/fa";
import { FiSearch, FiChevronDown, FiBell, FiHeart } from "react-icons/fi";
import { useNotifications } from "@/lib/useNotifications";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

export const Header = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Settings Modal State
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const { language, setLanguage, currency, setCurrency } = useSettings();
  const t = getTranslation(language);

  const pathname = usePathname();
  const router = useRouter();
  const { hasUnread } = useNotifications();

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY < 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user_token");
    window.location.reload();
  };

  const isTransparent = pathname === "/" && isTop;

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      router.push(`/katalog?location=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isTransparent ? 'bg-transparent py-2' : 'bg-white border-b border-gray-200 shadow-sm'}`}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 flex-1">
            <Link href="/" onClick={handleLogoClick}>
              <img 
                src="/logo-revtech-removebg.png" 
                alt="RevTech" 
                className={`h-8 w-auto transition-all ${isTransparent ? 'brightness-0 invert opacity-90 hover:opacity-100' : 'hover:opacity-80'}`} 
              />
            </Link>
            
            <div className={`hidden lg:flex items-center rounded-full px-4 py-2.5 w-full max-w-sm transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/50 focus-within:shadow-md group ${isTransparent ? 'bg-white/20' : 'bg-gray-100'}`}>
              <FiSearch className={`mr-3 text-lg transition-colors group-focus-within:text-gray-400 ${isTransparent ? 'text-white' : 'text-gray-400'}`} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                placeholder={t.destinationPlaceholder} 
                className={`bg-transparent border-none outline-none text-sm font-medium w-full transition-colors group-focus-within:text-gray-900 ${isTransparent ? 'text-white placeholder-white/80 group-focus-within:placeholder-gray-500' : 'text-gray-900 placeholder-gray-500'}`}
              />
            </div>
          </div>

          <nav className={`hidden md:flex items-center gap-6 text-sm font-bold transition-colors ${isTransparent ? 'text-white' : 'text-gray-600'}`}>
            <Link href="/" className={`py-2 transition-colors ${isTransparent ? 'hover:text-white/70' : 'hover:text-primary'}`}>{t.home}</Link>
            <Link href="/katalog?type=Hotel" className={`py-2 transition-colors ${isTransparent ? 'hover:text-white/70' : 'hover:text-primary'}`}>{t.hotel}</Link>
            <Link href="/katalog?type=Villa" className={`py-2 transition-colors ${isTransparent ? 'hover:text-white/70' : 'hover:text-primary'}`}>{t.villa}</Link>
            <Link href="/katalog?type=Apartemen" className={`py-2 transition-colors ${isTransparent ? 'hover:text-white/70' : 'hover:text-primary'}`}>{t.apartment}</Link>
            <Link href="/katalog?type=Resort" className={`py-2 transition-colors ${isTransparent ? 'hover:text-white/70' : 'hover:text-primary'}`}>{t.resort}</Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0 ml-4 md:ml-8">
            <div 
              onClick={() => setShowSettingsModal(true)}
              className={`hidden md:flex items-center gap-1.5 cursor-pointer px-3 py-1.5 rounded-full transition-colors text-sm font-bold border border-transparent ${isTransparent ? 'text-white hover:bg-white/10 border-white/20' : 'text-gray-600 hover:bg-gray-100 hover:text-primary border-gray-200'}`}
              title={t.settingsTitle}
            >
              {language} | {currency} <FiChevronDown className="text-xs ml-1" />
            </div>

            <div className="w-px h-6 bg-gray-300 hidden md:block mx-1"></div>

            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={() => router.push('/saved')}
                className={`p-2 rounded-full transition-colors ${isTransparent ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:text-primary hover:bg-gray-100'}`}
                title="Tersimpan"
              >
                <FiHeart className="text-xl" />
              </button>
              <Link href="/inbox" className="relative">
                <button className={`p-2 rounded-full transition-colors flex-shrink-0 ${isTransparent ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:text-primary hover:bg-gray-100'}`}>
                  <FiBell className="text-xl" />
                </button>
                {hasUnread && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
                )}
              </Link>
              
              <div 
                onClick={() => router.push('/profile')}
                className="flex items-center gap-2 border border-gray-200 rounded-full py-1.5 px-3 hover:shadow-md transition-shadow cursor-pointer hover:border-primary/30 bg-white"
              >
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                  R
                </div>
                <span className="text-sm font-semibold text-gray-700">{t.hiUser}</span>
                <FiChevronDown className="text-gray-500 ml-1" />
              </div>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Settings Modal (Language & Currency) */}
      <AnimatePresence>
        {showSettingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSettingsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl p-0 max-w-2xl w-full shadow-2xl relative overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowSettingsModal(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors z-10 bg-gray-50 hover:bg-gray-100 p-2 rounded-full"
              >
                <FaTimes className="text-xl" />
              </button>
              
              <div className="flex flex-col md:flex-row h-full">
                {/* Left Column: Language */}
                <div className="w-full md:w-1/2 p-8 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-8">{t.languageSettings}</h3>
                  <div className="space-y-6">
                    <label className="flex items-center justify-between cursor-pointer group">
                      <span className="text-[15px] font-medium text-gray-800">Bahasa Indonesia</span>
                      <div className={`w-5 h-5 rounded-full border-[6px] flex items-center justify-center transition-colors ${language === "ID" ? "border-primary bg-white shadow-sm" : "border-gray-200 bg-white group-hover:border-primary/50"}`} onClick={() => setLanguage("ID")}></div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer group">
                      <span className="text-[15px] font-medium text-gray-800">English</span>
                      <div className={`w-5 h-5 rounded-full border-[6px] flex items-center justify-center transition-colors ${language === "EN" ? "border-primary bg-white shadow-sm" : "border-gray-200 bg-white group-hover:border-primary/50"}`} onClick={() => setLanguage("EN")}></div>
                    </label>
                  </div>
                </div>

                {/* Right Column: Currency */}
                <div className="w-full md:w-1/2 p-8 bg-white flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">{t.currencySettings}</h3>
                  <div className="flex-1 overflow-y-auto max-h-[50vh] md:max-h-[320px] pr-4 space-y-8 custom-scrollbar">
                    <div>
                      <h4 className="text-xs font-bold text-gray-500 mb-5 uppercase tracking-wider">{t.recCurrency}</h4>
                      <div className="space-y-5">
                        {[
                          { code: 'IDR', name: 'Rupiah Indonesia' },
                          { code: 'SGD', name: 'Dolar Singapura' },
                          { code: 'USD', name: 'Dolar Amerika Serikat' },
                        ].map(curr => (
                          <label key={curr.code} className="flex items-center justify-between cursor-pointer group" onClick={() => setCurrency(curr.code)}>
                            <div className="flex items-center gap-5">
                              <span className="text-[15px] font-bold text-primary w-8">{curr.code}</span>
                              <span className="text-[15px] font-medium text-gray-800">{curr.name}</span>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-[6px] flex items-center justify-center transition-colors ${currency === curr.code ? "border-primary bg-white shadow-sm" : "border-gray-200 bg-white group-hover:border-primary/50"}`}></div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-gray-500 mb-5 uppercase tracking-wider">{t.otherCurrency}</h4>
                      <div className="space-y-5">
                        {[
                          { code: 'AUD', name: 'Dolar Australia' },
                          { code: 'CAD', name: 'Dolar Kanada' },
                          { code: 'CHF', name: 'Franc Swiss' },
                        ].map(curr => (
                          <label key={curr.code} className="flex items-center justify-between cursor-pointer group" onClick={() => setCurrency(curr.code)}>
                            <div className="flex items-center gap-5">
                              <span className="text-[15px] font-bold text-primary w-8">{curr.code}</span>
                              <span className="text-[15px] font-medium text-gray-800">{curr.name}</span>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-[6px] flex items-center justify-center transition-colors ${currency === curr.code ? "border-primary bg-white shadow-sm" : "border-gray-200 bg-white group-hover:border-primary/50"}`}></div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 mt-4 border-t border-gray-100 flex justify-end">
                    <Button onClick={() => setShowSettingsModal(false)} className="px-8 py-2.5 rounded-full font-bold shadow-md shadow-primary/30 text-[15px]">
                      {t.saveBtn}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
