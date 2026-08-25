"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useNotifications } from "@/lib/useNotifications";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { formatCurrency } from "@/lib/currency";

export default function CheckoutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDummyPayment, setShowDummyPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const { addNotification } = useNotifications();
  const { language, currency } = useSettings();
  const t = getTranslation(language);

  const basePrice = 25000000;
  const nights = 3;
  const totalBase = basePrice * nights;
  const tax = totalBase * 0.1;
  const grandTotal = totalBase + tax;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'bank' || paymentMethod === 'qris') {
      setShowDummyPayment(true);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        addNotification({
          title: t.notifPaySuccess,
          message: t.notifPaySuccessMsg,
          type: "success"
        });
        setShowModal(true);
      }, 1500);
    }
  };

  const processDummyPayment = () => {
    setShowDummyPayment(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addNotification({
        title: t.notifPaySuccess,
        message: t.notifPaySuccessMsg,
        type: "success"
      });
      setShowModal(true);
    }, 1000);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t.checkoutTitle}</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm">1</span>
                  {t.buyerData}
                </h2>
                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.fullName}</label>
                    <input type="text" defaultValue="Revan Fatkhurezi" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">{t.email}</label>
                      <input type="email" defaultValue="revtech.id.contact@gmail.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">{t.phone}</label>
                      <input type="tel" defaultValue="081290018819" className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                    </div>
                  </div>
                </form>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-primary flex items-center justify-center text-sm">2</span>
                  {t.paymentMethod}
                </h2>
                <div className="space-y-4">
                  <div onClick={() => setPaymentMethod('bank')} className={`flex items-center justify-between p-5 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'bank' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'bank' ? 'border-primary' : 'border-gray-300'}`}>
                        {paymentMethod === 'bank' && <div className="w-3 h-3 rounded-full bg-primary" />}
                      </div>
                      <span className="font-bold text-gray-900">{t.payBank}</span>
                    </div>
                    <span className="text-xs font-bold bg-white px-3 py-1.5 rounded-md text-gray-500 border border-gray-200 shadow-sm hidden sm:block">BCA/Mandiri/BNI</span>
                  </div>
                  
                  <div onClick={() => setPaymentMethod('qris')} className={`flex items-center justify-between p-5 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'qris' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'qris' ? 'border-primary' : 'border-gray-300'}`}>
                        {paymentMethod === 'qris' && <div className="w-3 h-3 rounded-full bg-primary" />}
                      </div>
                      <span className="font-bold text-gray-900">{t.payQRIS}</span>
                    </div>
                    <span className="text-xs font-bold bg-white px-3 py-1.5 rounded-md text-gray-500 border border-gray-200 shadow-sm hidden sm:block">GoPay/OVO/Dana</span>
                  </div>

                  <div onClick={() => setPaymentMethod('cc')} className={`flex items-center justify-between p-5 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'cc' ? 'border-primary bg-blue-50/40 ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'cc' ? 'border-primary' : 'border-gray-300'}`}>
                        {paymentMethod === 'cc' && <div className="w-3 h-3 rounded-full bg-primary" />}
                      </div>
                      <span className="font-bold text-gray-900">{t.payCC}</span>
                    </div>
                    <span className="text-xs font-bold bg-white px-3 py-1.5 rounded-md text-gray-500 border border-gray-200 shadow-sm hidden sm:block">Visa/Mastercard</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 sticky top-28">
                <h2 className="text-xl font-bold mb-6">{t.orderSummary}</h2>
                <div className="space-y-4 text-sm mb-6 border-b border-gray-100 pb-6">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-gray-500 shrink-0">{t.accommodation}</span>
                    <span className="font-bold text-gray-900 text-right">The Royal Serenity Villa</span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-gray-500 shrink-0">{t.checkinDate}</span>
                    <span className="font-bold text-gray-900 text-right">20 Jun 2026<br/><span className="text-xs font-normal text-gray-400">14:00</span></span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-gray-500 shrink-0">{t.checkoutDate}</span>
                    <span className="font-bold text-gray-900 text-right">23 Jun 2026<br/><span className="text-xs font-normal text-gray-400">12:00</span></span>
                  </div>
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-gray-500 shrink-0">{t.guests}</span>
                    <span className="font-bold text-gray-900 text-right">2 / 1 {t.beds}</span>
                  </div>
                  
                  <div className="pt-6 mt-6 border-t border-dashed border-gray-200 space-y-3">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-gray-500 text-sm">{formatCurrency(basePrice, currency)} x {nights} {t.night}</span>
                      <span className="font-bold text-gray-700 whitespace-nowrap">{formatCurrency(totalBase, currency)}</span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-gray-500 text-sm">{t.taxes} (10%)</span>
                      <span className="font-bold text-gray-700 whitespace-nowrap">{formatCurrency(tax, currency)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50/50 rounded-2xl p-4 mb-6 border border-blue-100">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-700">{t.totalBill}</span>
                    <span className="text-xl md:text-2xl font-black text-primary">{formatCurrency(grandTotal, currency)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-right">{t.taxInc}</p>
                </div>
                
                <Button variant="primary" className="w-full h-14 text-lg rounded-2xl shadow-xl shadow-primary/30 transition-all hover:scale-[1.02]" onClick={handlePayment} disabled={loading}>
                  {loading ? "..." : t.payBtn}
                </Button>
                <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-green-100 text-green-500 flex items-center justify-center text-[8px]">🔒</span>
                  {t.securePay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Dummy Payment Gateway Modal */}
      <AnimatePresence>
        {showDummyPayment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowDummyPayment(false)} />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl">
              <div className="bg-primary text-white p-6 text-center">
                <h3 className="font-bold text-lg mb-1">{paymentMethod === 'bank' ? t.checkoutDummyTitle1 : t.checkoutDummyTitle2}</h3>
                <p className="text-primary-foreground/80 text-sm">{t.checkoutDummySub}</p>
              </div>
              <div className="p-6 text-center">
                {paymentMethod === 'bank' ? (
                  <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-2">BCA - PT RevTech Indonesia</p>
                    <p className="text-2xl font-bold text-gray-900 tracking-wider">8901 2345 6789</p>
                  </div>
                ) : (
                  <div className="mb-6">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="Dummy QRIS" className="w-48 h-48 mx-auto" />
                  </div>
                )}
                <Button variant="primary" className="w-full h-12 rounded-xl" onClick={processDummyPayment}>
                  {t.checkoutSimulateBtn}
                </Button>
                <button onClick={() => setShowDummyPayment(false)} className="mt-4 text-sm font-bold text-gray-400 hover:text-gray-600">{t.checkoutCancel}</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
              onClick={() => {
                setShowModal(false);
                router.push("/");
              }}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white p-8 rounded-3xl max-w-md w-full text-center shadow-2xl"
            >
               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 text-4xl shadow-inner">
                ✓
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.checkoutSuccessTitle}</h2>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                {t.checkoutSuccessDesc}
              </p>
              <Button variant="primary" size="lg" className="w-full rounded-xl" onClick={() => {
                setShowModal(false);
                router.push("/");
              }}>
                {t.backHome}
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
