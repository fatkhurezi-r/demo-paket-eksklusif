import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SettingsProvider } from "@/lib/SettingsContext";
import { MobileNav } from "@/components/layout/MobileNav";
import DemoNavigator from "@/components/ui/DemoNavigator";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RevTech - Platform Booking Hotel, Villa & Resort Eksklusif",
  description: "Temukan penginapan terbaik dan eksklusif untuk liburan Anda. Tersedia ribuan pilihan hotel, villa, dan resort dengan jaminan harga terbaik dari RevTech.",
  keywords: "booking hotel, sewa villa, penginapan murah, resort eksklusif, liburan bali, revtech, akomodasi, tiket liburan",
  openGraph: {
    title: "RevTech - Booking Akomodasi Eksklusif",
    description: "Temukan penginapan terbaik untuk liburan Anda dengan penawaran spesial setiap harinya.",
    type: "website",
    locale: "id_ID"
  },
  icons: {
    icon: '/icon.png',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 font-sans overflow-x-hidden">
        <SettingsProvider>
          <div className="flex-grow pb-16 md:pb-0">
            {children}
          </div>
          <MobileNav />
          <DemoNavigator />
        </SettingsProvider>
      </body>
    </html>
  );
}
