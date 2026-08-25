"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VillaCard } from "@/components/ui/VillaCard";
import { villasData, Villa } from "@/lib/data";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

function KatalogContent() {
  const searchParams = useSearchParams();
  const locationQuery = searchParams.get("location")?.toLowerCase() || "";
  const typeQuery = searchParams.get("type")?.toLowerCase() || "";
  
  const filteredVillas = villasData.filter(v => {
    const query = locationQuery;
    const matchLocation = query ? (v.location.toLowerCase().includes(query) || v.name.toLowerCase().includes(query)) : true;
    const matchType = typeQuery ? v.type.toLowerCase() === typeQuery : true;
    return matchLocation && matchType;
  });

  const { language } = useSettings();
  const t = getTranslation(language);

  let heading = t.allProps;
  if (typeQuery && locationQuery) {
    heading = `${typeQuery.charAt(0).toUpperCase() + typeQuery.slice(1)}: ${t.searchResult} "${searchParams.get("location")}"`;
  } else if (typeQuery) {
    heading = `${t.bestChoice} ${typeQuery.charAt(0).toUpperCase() + typeQuery.slice(1)}`;
  } else if (locationQuery) {
    heading = `${t.searchResult} "${searchParams.get("location")}"`;
  }

  return (
    <main className="flex-grow pt-28 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          {heading}
        </h1>
        
        {filteredVillas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredVillas.map((villa, index) => (
              <VillaCard key={villa.id} {...villa} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.notFound}</h3>
            <p className="text-gray-500">{t.tryOther}</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Katalog() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="h-screen bg-gray-50 flex items-center justify-center text-primary font-bold">Loading...</div>}>
        <KatalogContent />
      </Suspense>
      <Footer />
    </>
  );
}
