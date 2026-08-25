"use client";

import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FiUser, FiSettings, FiCreditCard, FiBell, FiLogOut, FiGlobe, FiChevronRight } from "react-icons/fi";

export default function ProfilePage() {
  const { language, setLanguage } = useSettings();
  const t = getTranslation(language);

  const menuItems = [
    { icon: FiUser, label: t.accountDetails },
    { icon: FiCreditCard, label: t.paymentMethods },
    { icon: FiBell, label: t.notifications },
    { icon: FiSettings, label: t.preferences },
  ];

  return (
    <>
      <Header />
      <main className="flex-grow bg-gray-50 pt-28 pb-20 min-h-screen">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Profile Header */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center border-4 border-white shadow-md shrink-0">
              <span className="text-primary text-4xl font-bold">R</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">RevTech User</h1>
              <p className="text-gray-500 text-sm">user@revtech.com</p>
              <div className="mt-3 inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
                ⭐ Premium Member
              </div>
            </div>
          </div>

          {/* Menu Options */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            {menuItems.map((item, idx) => (
              <div key={idx} className={`flex items-center justify-between p-5 hover:bg-gray-50 cursor-pointer transition-colors ${idx !== menuItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                    <item.icon className="text-lg" />
                  </div>
                  <span className="font-semibold text-gray-700">{item.label}</span>
                </div>
                <FiChevronRight className="text-gray-400" />
              </div>
            ))}
          </div>
          
          {/* Language Toggle in Profile */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex items-center justify-between mb-8">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                  <FiGlobe className="text-lg" />
                </div>
                <span className="font-semibold text-gray-700">{t.languageSetting}</span>
             </div>
             <div className="flex items-center bg-gray-100 rounded-full p-1">
                <button 
                  onClick={() => setLanguage('ID')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${language === 'ID' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  ID
                </button>
                <button 
                  onClick={() => setLanguage('EN')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${language === 'EN' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  EN
                </button>
             </div>
          </div>

          {/* Logout */}
          <button className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
            <FiLogOut /> {t.logout}
          </button>

        </div>
      </main>
      <Footer />
    </>
  );
}
