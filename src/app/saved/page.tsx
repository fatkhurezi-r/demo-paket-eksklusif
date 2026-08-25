"use client";

import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { VillaCard } from "@/components/ui/VillaCard";
import { villasData } from "@/lib/data";
import { useRouter } from "next/navigation";
import { FiHeart } from "react-icons/fi";
import { motion } from "framer-motion";

export default function SavedPage() {
  const { language, savedItems } = useSettings();
  const t = getTranslation(language);
  const router = useRouter();

  const savedVillas = villasData.filter(villa => savedItems.includes(villa.id));

  return (
    <>
      <Header />
      <main className="flex-grow bg-gray-50 pt-32 pb-20 min-h-[85vh] flex flex-col items-center">
        {savedVillas.length === 0 ? (
          <div className="container mx-auto px-4 max-w-2xl text-center flex flex-col items-center justify-center flex-grow">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner"
            >
              <FiHeart className="text-red-300 text-6xl" />
            </motion.div>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              {t.savedEmptyTitle}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 mb-10 text-lg"
            >
              {t.savedEmptyDesc}
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button onClick={() => router.push('/katalog')} className="px-8 py-3 text-lg rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                {t.exploreNow}
              </Button>
            </motion.div>
          </div>
        ) : (
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{t.saved}</h1>
              <p className="text-gray-500">{savedVillas.length} {language === 'ID' ? 'Akomodasi tersimpan di daftar Anda' : 'Accommodations saved in your list'}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedVillas.map((villa, index) => (
                <VillaCard key={villa.id} {...villa} index={index} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
