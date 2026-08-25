"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaBed, FaStar, FaWifi, FaSwimmingPool } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { formatCurrency } from "@/lib/currency";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

interface VillaCardProps {
  id: string;
  name: string;
  type?: string;
  location: string;
  price: string;
  priceNumeric: number;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
  index: number;
  rating?: number;
  reviews?: number;
}

export const VillaCard = ({ id, name, type, location, priceNumeric, image, beds, index, rating = 4.9, reviews = 120 }: VillaCardProps) => {
  const { currency, language, isSaved, toggleSaved } = useSettings();
  const t = getTranslation(language);
  const saved = isSaved(id);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleSaved(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      <Link href={`/villa/${id}`} className="block flex-1 flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <button 
            onClick={handleSave}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-all duration-300 z-10"
          >
            <FiHeart className={`text-lg transition-colors ${saved ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500'}`} />
          </button>
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {type && (
              <div className="bg-primary text-white px-2 py-1 rounded-md text-xs font-bold shadow-sm self-start uppercase tracking-wider">
                {type === "Apartemen" ? t.apartment : type === "Hotel" ? t.hotel : type === "Resort" ? t.resort : t.villa}
              </div>
            )}
            <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-gray-900 shadow-sm flex items-center gap-1 self-start">
              <FaStar className="text-[#FFC107] text-sm" /> {rating} ({reviews}+)
            </div>
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <div className="text-gray-500 text-xs font-medium mb-1 line-clamp-1">
            {location}
          </div>
          <h3 className="text-lg font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
          
          <div className="flex items-center gap-2 text-[11px] font-medium text-gray-600 mb-4 flex-wrap">
            <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full"><FaBed className="text-gray-400" /> {beds} {t.beds}</div>
            <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full"><FaSwimmingPool className="text-gray-400" /> {t.pool}</div>
            <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full"><FaWifi className="text-gray-400" /> WiFi</div>
          </div>
          
          <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between items-end">
            <div>
              <p className="text-sm text-gray-500 mb-1">{t.startingFrom}</p>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(priceNumeric, currency)}
                <span className="text-sm font-normal text-gray-500"> / {t.night}</span>
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
