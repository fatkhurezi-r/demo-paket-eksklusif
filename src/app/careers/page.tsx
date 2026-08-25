"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { motion } from "framer-motion";

export default function CareersPage() {
  const { language } = useSettings();
  const t = getTranslation(language);

  return (
    <>
      <Header />
      <main className="min-h-[70vh] bg-white pt-36 pb-20 flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="container mx-auto px-4 max-w-3xl">
          <div className="w-20 h-20 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">💼</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t.careersTitle}</h1>
          <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-8">{t.careersDesc}</p>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
