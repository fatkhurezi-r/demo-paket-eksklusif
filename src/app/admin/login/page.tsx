"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@revtech.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      // Pintu Rahasia Admin
      if (email === "admin@revtech.com") {
        localStorage.setItem("admin_token", "true");
        window.location.href = "/dashboard";
      } else {
        setError("Akses Ditolak. Gunakan email admin@revtech.com");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-200 p-8 rounded-2xl shadow-xl"
        >
          <div className="mb-10 text-center">
            <Link href="/" className="text-3xl font-bold text-primary tracking-tight inline-block mb-2">RevTech.</Link>
            <div className="text-xs text-red-500 uppercase tracking-widest font-bold mb-4">Secret Admin Portal</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">System Login</h1>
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
              <label className="block text-sm font-bold text-gray-700 mb-2">Admin Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-red-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-red-500 transition-all"
                required
              />
            </div>
            
            <Button type="submit" variant="primary" size="lg" className="w-full bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/30 text-white border-none mt-4 rounded-xl h-14" disabled={loading}>
              {loading ? "Verifying..." : "Authorize"}
            </Button>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
