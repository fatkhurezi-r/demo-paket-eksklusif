"use client";

import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MasonryGallery } from "@/components/villa/MasonryGallery";
import { CheckoutForm } from "@/components/villa/CheckoutForm";
import { FaWifi, FaSwimmingPool, FaSnowflake, FaTv, FaParking, FaConciergeBell, FaStar } from "react-icons/fa";
import { Villa } from "@/lib/data";

export function VillaDetailClient({ villa }: { villa: Villa }) {
  const { language } = useSettings();
  const t = getTranslation(language);

  return (
    <>
      <Header />
      <main className="flex-grow pt-28 pb-16 bg-white min-h-screen">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 font-medium">
              <span className="text-primary uppercase tracking-wider">{villa.location}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{villa.name}</h1>
            <div className="flex items-center gap-2 text-gray-600 font-medium flex-wrap">
               <span className="flex items-center gap-1 text-gray-900 font-bold bg-gray-100 px-2 py-0.5 rounded text-sm shadow-sm"><FaStar className="text-[#FFC107]" /> 4.9</span> 
               <span>· 120 {t.reviews}</span>
               <span>· {villa.beds * 2} {t.guests}</span>
               <span>· {villa.beds} {t.rooms}</span>
               <span>· {villa.baths} {t.baths}</span>
               <span>· {villa.sqft} m²</span>
            </div>
          </div>

          <MasonryGallery images={villa.images} />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.aboutAccomm}</h2>
              <div className="prose max-w-none text-gray-600 leading-relaxed mb-12 text-base md:text-lg">
                <p className="mb-4">{language === 'EN' ? villa.descriptionEn : villa.description}</p>
                <p>
                  {t.descParagraph}
                </p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.topFacilities}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaSwimmingPool className="text-primary text-xl" /> {t.pool}
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaConciergeBell className="text-primary text-xl" /> {t.servant}
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaWifi className="text-primary text-xl" /> {t.wifi}
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaSnowflake className="text-primary text-xl" /> {t.ac}
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaTv className="text-primary text-xl" /> {t.cinema}
                </div>
                <div className="flex items-center gap-3 text-gray-700 font-medium p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:border-primary transition-colors">
                  <FaParking className="text-primary text-xl" /> {t.parking}
                </div>
              </div>
            </div>

            <div className="relative">
              <CheckoutForm price={villa.price} priceNumeric={villa.priceNumeric} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
