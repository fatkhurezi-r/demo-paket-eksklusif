"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaLock, FaGoogle, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useNotifications } from "@/lib/useNotifications";
import { Button } from "@/components/ui/Button";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

export default function Login() {
  const router = useRouter();
  const { language } = useSettings();
  const t = getTranslation(language);
  const [email, setEmail] = useState("revtech.id.contact@gmail.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { addNotification } = useNotifications();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (email.includes("@")) {
        localStorage.setItem("user_token", "true");
        addNotification({
          title: "Selamat Datang di RevTech! 👋",
          message: "Akun Anda berhasil masuk. Mulai rencanakan liburan impian Anda dengan penawaran terbaik dari kami.",
          type: "info"
        });
        window.dispatchEvent(new Event('auth_changed'));
        router.push('/');
      } else {
        setError("Invalid email format.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-white flex flex-col md:flex-row">
      <div className="flex-1 relative hidden md:block">
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Luxury Villa Login" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-8 relative bg-white">
        <div className="absolute top-8 right-8">
          <Link href="/" className="text-gray-500 hover:text-primary transition-colors text-sm font-medium">
            {t.backHome}
          </Link>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center md:text-left">
            <Link href="/" className="text-3xl font-bold text-primary tracking-tight inline-block mb-4">RevTech.</Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.loginTitle}</h1>
            <p className="text-gray-500">{t.loginSub}</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleLogin}>
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm font-medium"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">{t.emailLabel}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-gray-700">{t.passLabel}</label>
                <Link href="#" className="text-xs font-bold text-primary hover:text-blue-700">{t.forgotPass}</Link>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                required
              />
            </div>
            
            <Button type="submit" variant="primary" size="lg" className="w-full h-14 rounded-xl shadow-lg shadow-primary/30" disabled={loading}>
              {loading ? "..." : t.loginBtn}
            </Button>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
