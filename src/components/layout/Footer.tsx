"use client";

import Link from "next/link";
import { FaInstagram, FaTiktok, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

export const Footer = () => {
  const { language } = useSettings();
  const t = getTranslation(language);

  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="col-span-1 md:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <img src="/logo-revtech-removebg.png" alt="RevTech" className="h-8 w-auto mb-6 hover:opacity-80 transition-opacity" />
            </Link>
            <p className="mb-6 max-w-sm text-sm text-gray-500">
              {t.footerDesc}
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://instagram.com/revtech_id" target="_blank" rel="noreferrer" title="Instagram @revtech_id" className="hover:text-primary transition-colors bg-gray-50 p-2.5 rounded-full hover:bg-primary/10"><FaInstagram size={18} /></a>
              <a href="https://tiktok.com/@hi.revtech" target="_blank" rel="noreferrer" title="TikTok @hi.revtech" className="hover:text-primary transition-colors bg-gray-50 p-2.5 rounded-full hover:bg-primary/10"><FaTiktok size={18} /></a>
              <a href="https://wa.me/6281290018819" target="_blank" rel="noreferrer" title="WhatsApp +62 812-9001-8819" className="hover:text-primary transition-colors bg-gray-50 p-2.5 rounded-full hover:bg-primary/10"><FaWhatsapp size={18} /></a>
            </div>
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">{t.company}</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.aboutUs}</Link></li>
              <li><Link href="/careers" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.careers}</Link></li>
              <li><Link href="/press" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.press}</Link></li>
              <li><Link href="/blog" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.blog}</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">{t.quickLinks}</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.hotel}</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.villa}</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">{t.resort}</Link></li>
              <li><Link href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">Promo</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1 md:col-span-4">
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">{t.contactUs}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <FaMapMarkerAlt className="mt-0.5 text-primary shrink-0" />
                <span>Sukabumi, Jawa Barat, Indonesia</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <FaWhatsapp className="text-primary shrink-0" />
                <span>+62 812-9001-8819</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <FaEnvelope className="text-primary shrink-0" />
                <span>revtech.id.contact@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex justify-center items-center">
          <p className="text-gray-500 text-sm text-center">
            &copy; {new Date().getFullYear()} RevTech Indonesia. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};
