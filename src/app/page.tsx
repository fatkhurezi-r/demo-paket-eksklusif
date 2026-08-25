"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VillaCard } from "@/components/ui/VillaCard";
import { Button } from "@/components/ui/Button";
import { useProperties } from "@/lib/useProperties";
import { FiSearch, FiCalendar, FiGift, FiSunrise, FiPercent, FiClock } from "react-icons/fi";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

export default function Home() {
  const router = useRouter();
  const [locationQuery, setLocationQuery] = useState("");
  const [rentType, setRentType] = useState("harian");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [filterRent, setFilterRent] = useState("Semua");
  const [filterType, setFilterType] = useState("Semua");
  const [showLocationPopover, setShowLocationPopover] = useState(false);
  const [claimedPromo1, setClaimedPromo1] = useState(false);
  const [claimedPromo2, setClaimedPromo2] = useState(false);

  const { properties: villasData, loading } = useProperties();
  const { language } = useSettings();
  const t = getTranslation(language);

  useEffect(() => {
    const today = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckIn(today.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (!checkIn) return;
    const inDate = new Date(checkIn);
    const outDate = new Date(inDate);
    if (rentType === "harian") {
      outDate.setDate(outDate.getDate() + 1);
    } else {
      outDate.setMonth(outDate.getMonth() + 1);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckOut(outDate.toISOString().split('T')[0]);
  }, [rentType, checkIn]);

  const handleSearch = () => {
    if (locationQuery.trim()) {
      router.push(`/katalog?location=${encodeURIComponent(locationQuery.trim())}`);
    } else {
      router.push('/katalog');
    }
  };

  const filteredVillas = villasData.filter(v => {
    const matchRent = filterRent === "Semua" || (v.rentTypes && v.rentTypes.includes(filterRent));
    const matchType = filterType === "Semua" || v.type === filterType;
    return matchRent && matchType;
  });

  return (
    <>
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[700px] pt-36 pb-24 flex flex-col justify-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
              alt="Beautiful Landscape Hero" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/10"></div>
          </div>
          
          <div className="container relative z-10 mx-auto px-4 text-center mb-8">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-lg"
            >
              {t.heroTitle}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-white/95 font-medium drop-shadow-md max-w-2xl mx-auto"
            >
              {t.heroSubtitle}
            </motion.p>
          </div>

          {/* Floating Search Widget (Horizontal) */}
          <div className="relative z-20 container mx-auto px-4">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] p-6 md:p-8 border border-gray-100"
          >
            {/* Top Radio Buttons */}
            <div className="flex items-center gap-8 mb-6 px-2">
              <label className="flex items-center gap-3 cursor-pointer group" onClick={() => setRentType("harian")}>
                <div className={`w-5 h-5 rounded-full border-[5px] flex items-center justify-center bg-white shadow-sm transition-colors ${rentType === "harian" ? "border-primary" : "border-gray-200"}`}>
                </div>
                <span className={`text-sm font-bold transition-colors ${rentType === "harian" ? "text-gray-900" : "text-gray-500 group-hover:text-gray-700"}`}>{t.daily}</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group" onClick={() => setRentType("bulanan")}>
                <div className={`w-5 h-5 rounded-full border-[5px] flex items-center justify-center bg-white shadow-sm transition-colors ${rentType === "bulanan" ? "border-primary" : "border-gray-200"}`}>
                </div>
                <span className={`text-sm font-bold transition-colors ${rentType === "bulanan" ? "text-gray-900" : "text-gray-500 group-hover:text-gray-700"}`}>{t.monthly}</span>
              </label>
            </div>

            {/* Form Fields */}
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
              {/* Location Popover */}
              <div className="relative col-span-1 bg-white rounded-2xl p-4 border border-gray-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all hover:bg-gray-50 flex flex-col justify-center">
                <div onClick={() => setShowLocationPopover(true)} className="cursor-pointer w-full h-full flex flex-col justify-center">
                  <label className="block text-xs text-gray-500 font-bold mb-1.5 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
                    <FiSearch className="text-primary text-sm" /> {t.destinationLabel}
                  </label>
                  <div className={`font-bold text-[15px] truncate ${locationQuery ? 'text-gray-900' : 'text-gray-400'}`}>
                    {locationQuery || t.destinationEmpty}
                  </div>
                </div>

                <AnimatePresence>
                  {showLocationPopover && (
                    <>
                      {/* Invisible backdrop to close popover when clicking outside */}
                      <div className="fixed inset-0 z-40" onClick={() => setShowLocationPopover(false)} />
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-[110%] left-0 w-[340px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 z-50 cursor-auto"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-gray-900 text-lg">{t.selectCity}</h4>
                        </div>
                        <div className="bg-gray-50 rounded-xl flex items-center p-3 mb-6 border border-gray-200 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                          <FiSearch className="text-gray-400 mr-2 text-lg" />
                          <input 
                            type="text" 
                            value={locationQuery}
                            onChange={(e) => setLocationQuery(e.target.value)}
                            placeholder={t.enterCity} 
                            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-900 placeholder-gray-400"
                            autoFocus
                          />
                        </div>
                        <h5 className="font-bold text-gray-900 mb-4 text-base">{t.popDest}</h5>
                        <div className="flex flex-wrap gap-2.5">
                          {["Jakarta", "Bali", "Surabaya", "Medan", "Yogyakarta", "Lombok"].map((city) => (
                            <button 
                              key={city}
                              type="button"
                              onClick={() => { setLocationQuery(city); setShowLocationPopover(false); }}
                              className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold text-gray-700 hover:border-primary hover:text-primary transition-colors shadow-sm"
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Check-in */}
              <div className="col-span-1 bg-white rounded-2xl p-4 border border-gray-200 hover:bg-gray-50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all cursor-pointer flex flex-col justify-center">
                <label className="block text-xs text-gray-500 font-bold mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                  <FiCalendar className="text-primary text-sm" /> {t.checkin}
                </label>
                <input 
                  type="date" 
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 font-bold text-[15px] cursor-pointer" 
                />
              </div>

              {/* Check-out */}
              <div className="col-span-1 bg-white rounded-2xl p-4 border border-gray-200 hover:bg-gray-50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all cursor-pointer flex flex-col justify-center">
                <label className="block text-xs text-gray-500 font-bold mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                  <FiCalendar className="text-primary text-sm" /> {t.checkout}
                </label>
                <input 
                  type="date" 
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent border-none outline-none text-gray-900 font-bold text-[15px] cursor-pointer" 
                />
              </div>

              {/* Guests */}
              <div className="col-span-1 bg-white rounded-2xl p-4 border border-gray-200 hover:bg-gray-50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all cursor-pointer flex flex-col justify-center">
                <label className="block text-xs text-gray-500 font-bold mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                  {t.guestRoom}
                </label>
                <select className="w-full bg-transparent border-none outline-none text-gray-900 font-bold text-[15px] cursor-pointer">
                  <option>{t.room1}</option>
                  <option>{t.room2}</option>
                  <option>{t.room3}</option>
                </select>
              </div>

              {/* Button */}
              <div className="col-span-1 flex items-end">
                <Button 
                  type="submit"
                  variant="primary" 
                  className="w-full h-full min-h-[64px] text-lg font-bold rounded-2xl shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all" 
                >
                  {t.searchBtn}
                </Button>
              </div>
            </form>

            {/* Promo Text */}
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-600 bg-blue-50/50 p-4 rounded-xl border border-blue-50">
              <div className="bg-blue-100 text-[#0178c7] rounded-lg w-8 h-8 flex items-center justify-center font-bold text-lg shrink-0">
                %
              </div>
              <p className="flex-1 font-medium">
                {t.promoBannerText}{' '}
                <a href="#" className="text-[#0178c7] font-bold hover:underline">{t.promoBannerLink}</a>
              </p>
            </div>
          </motion.div>
          </div>
        </section>

        {/* Promo Section */}
        <section className="py-16 bg-white border-t border-gray-100 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 relative">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block"
              >
                {t.promoSubtitle}
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight"
              >
                {t.promoTitle}
              </motion.h2>
            </div>
            
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Voucher 1: Theme Primary Blue */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -3, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="flex bg-gradient-to-r from-[#015a96] to-[#0178c7] rounded-2xl shadow-xl relative overflow-hidden h-[150px] group border border-[#0178c7]/50"
              >
                {/* Punch holes */}
                <div className="absolute top-0 left-[25%] w-6 h-6 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.1)]"></div>
                <div className="absolute bottom-0 left-[25%] w-6 h-6 bg-white rounded-full -translate-x-1/2 translate-y-1/2 z-10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                
                {/* Decorative background */}
                <div className="absolute -right-4 -bottom-4 text-white opacity-10 text-8xl transform rotate-12 transition-transform duration-700 group-hover:scale-110">
                   <FiPercent />
                </div>
                
                {/* Left side (25%) */}
                <div className="w-[25%] relative flex flex-col items-center justify-center text-white px-2 py-4 border-r-2 border-dashed border-white/30">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2 shadow-sm backdrop-blur-sm">
                    <FiGift className="text-white text-2xl" />
                  </div>
                  <div className="text-[10px] md:text-[11px] font-bold text-center tracking-widest text-white uppercase leading-tight">NEW USER</div>
                </div>
                
                {/* Right side (75%) */}
                <div className="w-[75%] flex flex-col justify-center p-5 md:p-6 relative z-10">
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                    <h4 className="font-bold text-white text-lg md:text-xl leading-tight line-clamp-1">{t.promo1Title}</h4>
                    <span className="bg-white/20 text-white text-[9px] md:text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/30 whitespace-nowrap shrink-0">
                      {t.limited}
                    </span>
                  </div>
                  <p className="text-blue-100 text-xs md:text-sm leading-snug mb-3 max-w-[85%] line-clamp-2">{t.promo1Desc}</p>
                  
                  <div className="mt-auto flex flex-row items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-blue-100 text-[10px] md:text-xs font-medium">
                      <FiClock className="text-sm shrink-0" /> <span className="line-clamp-1">{t.validUntil}</span>
                    </div>
                    <button 
                      onClick={() => setClaimedPromo1(true)}
                      disabled={claimedPromo1}
                      className={`px-5 py-2 rounded-lg font-bold text-xs transition-all duration-300 whitespace-nowrap shrink-0 ${claimedPromo1 ? 'bg-white/10 text-white/50 cursor-not-allowed border border-white/10' : 'bg-white text-[#0178c7] hover:shadow-lg hover:-translate-y-0.5'}`}
                    >
                      {claimedPromo1 ? t.claimedBtn : t.claimBtn}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Voucher 2: Theme Sky Blue */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -3, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="flex bg-gradient-to-r from-[#0178c7] to-[#029ae0] rounded-2xl shadow-xl relative overflow-hidden h-[150px] group border border-[#029ae0]/50"
              >
                {/* Punch holes */}
                <div className="absolute top-0 left-[25%] w-6 h-6 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.1)]"></div>
                <div className="absolute bottom-0 left-[25%] w-6 h-6 bg-white rounded-full -translate-x-1/2 translate-y-1/2 z-10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                
                {/* Decorative background */}
                <div className="absolute -right-4 -bottom-4 text-white opacity-10 text-8xl transform -rotate-12 transition-transform duration-700 group-hover:scale-110">
                   <FiSunrise />
                </div>
                
                {/* Left side (25%) */}
                <div className="w-[25%] relative flex flex-col items-center justify-center text-white px-2 py-4 border-r-2 border-dashed border-white/30">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-2 shadow-sm backdrop-blur-sm">
                    <FiSunrise className="text-white text-2xl" />
                  </div>
                  <div className="text-[10px] md:text-[11px] font-bold text-center tracking-widest text-white uppercase leading-tight">STAYCATION</div>
                </div>
                
                {/* Right side (75%) */}
                <div className="w-[75%] flex flex-col justify-center p-5 md:p-6 relative z-10">
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                    <h4 className="font-bold text-white text-lg md:text-xl leading-tight line-clamp-1">{t.promo2Title}</h4>
                    <span className="bg-white/20 text-white text-[9px] md:text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/30 whitespace-nowrap shrink-0">
                      {t.hotDeal}
                    </span>
                  </div>
                  <p className="text-sky-100 text-xs md:text-sm leading-snug mb-3 max-w-[85%] line-clamp-2">{t.promo2Desc}</p>
                  
                  <div className="mt-auto flex flex-row items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-sky-100 text-[10px] md:text-xs font-medium">
                      <FiClock className="text-sm shrink-0" /> <span className="line-clamp-1">{t.validToday}</span>
                    </div>
                    <button 
                      onClick={() => setClaimedPromo2(true)}
                      disabled={claimedPromo2}
                      className={`px-5 py-2 rounded-lg font-bold text-xs transition-all duration-300 whitespace-nowrap shrink-0 ${claimedPromo2 ? 'bg-white/10 text-white/50 cursor-not-allowed border border-white/10' : 'bg-white text-[#0178c7] hover:shadow-lg hover:-translate-y-0.5'}`}
                    >
                      {claimedPromo2 ? t.claimedBtn : t.claimBtn}
                    </button>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Featured Villas Section */}
        <section className="py-16 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{t.popular}</h2>
                <p className="text-gray-500">{t.popularSub}</p>
              </div>
            </div>
            
            {/* Filters */}
            <div className="mb-10 space-y-6">
              {/* Filter Rent Type */}
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm w-full md:w-fit">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-wider text-center md:text-left">{t.rentType}</span>
                <div className="w-px h-6 bg-gray-200 hidden md:block"></div>
                <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6">
                  {['Semua', 'Harian', 'Bulanan'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group" onClick={() => setFilterRent(type)}>
                      <div className={`w-5 h-5 rounded-full border-[5px] flex items-center justify-center transition-colors shrink-0 ${filterRent === type ? "border-primary bg-white" : "border-gray-200 bg-white group-hover:border-primary/50"}`}>
                      </div>
                      <span className={`text-sm font-bold transition-colors whitespace-nowrap ${filterRent === type ? "text-gray-900" : "text-gray-500 group-hover:text-gray-700"}`}>
                        {type === "Semua" ? t.all : type === "Harian" ? t.daily : t.monthly}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filter Property Type */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {['Semua', 'Hotel', 'Villa', 'Apartemen', 'Resort'].map(type => (
                  <button 
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap snap-center shrink-0 ${filterType === type ? 'bg-primary text-white shadow-md shadow-primary/30' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300'}`}
                  >
                    {type === "Semua" ? t.all : type === "Hotel" ? t.hotel : type === "Villa" ? t.villa : type === "Apartemen" ? t.apartment : t.resort}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {loading ? (
                <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                  <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Memuat Akomodasi...</h3>
                </div>
              ) : filteredVillas.length > 0 ? (
                filteredVillas.slice(0, 8).map((villa, index) => (
                  <VillaCard key={villa.id} {...villa} index={index} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                  <div className="text-4xl mb-4">🏠</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{t.emptyState}</h3>
                  <Button variant="outline" className="mt-4" onClick={() => {setFilterRent('Semua'); setFilterType('Semua');}}>{t.resetFilter}</Button>
                </div>
              )}
            </div>
            
            <div className="mt-12 flex justify-center">
              <Button variant="outline" className="w-full md:w-auto md:min-w-[240px] h-12 text-base font-bold shadow-sm" onClick={() => router.push(filterType === 'Semua' ? '/katalog' : `/katalog?type=${filterType}`)}>
                {filterType === 'Semua' ? `${t.seeAll} ${t.allProps}` : `${t.seeAll} ${filterType === "Hotel" ? t.hotel : filterType === "Villa" ? t.villa : filterType === "Apartemen" ? t.apartment : t.resort}`}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
