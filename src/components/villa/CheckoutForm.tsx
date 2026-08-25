"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";

export const CheckoutForm = ({ price, priceNumeric }: { price: string, priceNumeric?: number }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const { language } = useSettings();
  const t = getTranslation(language);
  
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckIn(today.toISOString().split('T')[0]);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckOut(tomorrow.toISOString().split('T')[0]);
  }, []);

  const calculateNights = (inDate: string, outDate: string) => {
    if (!inDate || !outDate) return 1;
    const start = new Date(inDate);
    const end = new Date(outDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const basePrice = priceNumeric || 25000000;
  const totalNights = calculateNights(checkIn, checkOut);
  const subtotal = basePrice * totalNights;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  const formatIDR = (num: number) => `Rp ${num.toLocaleString('id-ID')}`;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isLoggedIn = localStorage.getItem("user_token") === "true";
    if (!isLoggedIn) {
      alert(t.loginToBook);
      router.push("/login");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/checkout");
    }, 1000);
  };

  return (
    <>
      <motion.form 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        onSubmit={handleBooking} 
        className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 sticky top-28 shadow-2xl shadow-gray-200/50"
      >
        <div className="flex items-end gap-1 mb-6">
           <span className="text-2xl font-bold text-primary">{price}</span>
           <span className="text-gray-500 text-sm font-medium mb-1">{t.perNight}</span>
        </div>

        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Check In</label>
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Check Out</label>
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" />
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">{t.amountGuests}</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-all font-medium cursor-pointer">
              <option>{t.guest1}</option>
              <option>{t.guest2}</option>
              <option>{t.guest3}</option>
              <option>{t.guest4}</option>
              <option>{t.guest5}</option>
            </select>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 mb-6 space-y-3">
          <div className="flex justify-between text-sm text-gray-600 font-medium">
            <span>{price} x {totalNights} {t.perNight.replace('/', '')}</span>
            <span>{formatIDR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 font-medium">
            <span>{t.taxFee} (10%)</span>
            <span>{formatIDR(serviceFee)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg text-gray-900 pt-3 border-t border-gray-200 mt-2">
            <span>{t.totalPay}</span>
            <span className="text-primary">{formatIDR(total)}</span>
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full shadow-lg shadow-primary/30 h-14 text-lg rounded-xl" disabled={loading}>
          {loading ? t.processing : t.bookNow}
        </Button>
      </motion.form>
    </>
  );
};
