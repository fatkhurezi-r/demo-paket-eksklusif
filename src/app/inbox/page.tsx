"use client";

import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FaBell, FaComments, FaPaperPlane, FaRegBell, FaCheckCircle, FaPercentage, FaInfoCircle, FaTimes } from "react-icons/fa";
import { useNotifications, Notification } from "@/lib/useNotifications";
import { useSettings } from "@/lib/SettingsContext";
import { getTranslation } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

export default function InboxPage() {
  const { language } = useSettings();
  const t = getTranslation(language);

  const [activeTab, setActiveTab] = useState<"notifications" | "chats">("notifications");
  const [activeChatId, setActiveChatId] = useState<string>("cs");
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [selectedNotif, setSelectedNotif] = useState<Notification | null>(null);

  const { notifications, markAsRead, markAllAsRead } = useNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  const chatThreads = [
    { id: 'cs', name: t.chatCSTitle, avatar: 'CS', lastMessage: t.chatCSLastMsg, time: '10:00' },
    { id: 'owner1', name: t.chatRSTitle, avatar: 'RS', lastMessage: t.chatRSLastMsg, time: t.timeYesterday },
  ];

  const [chatMessages, setChatMessages] = useState<Record<string, { sender: string, text: string, time: string }[]>>({});

  useEffect(() => {
    setChatMessages({
      'cs': [
        { sender: 'cs', text: t.chatCSMsg1, time: '10:00' }
      ],
      'owner1': [
        { sender: 'me', text: t.chatRSMsg1, time: t.timeYesterday1400 },
        { sender: 'owner', text: t.chatRSMsg2, time: t.timeYesterday1415 }
      ]
    });
  }, [t.chatCSTitle]); // Re-render chat messages when language changes

  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      const parent = messagesEndRef.current.parentElement;
      if (parent) {
        parent.scrollTop = parent.scrollHeight;
      }
    }
  };

  useEffect(() => {
    if (activeTab === 'chats') {
      scrollToBottom();
    }
  }, [chatMessages, isTyping, activeTab, activeChatId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const currentChatId = activeChatId;
    const newMsgObj = { sender: 'me', text: newMessage, time: t.timeJustNow };
    
    setChatMessages(prev => ({
      ...prev,
      [currentChatId]: [...(prev[currentChatId] || []), newMsgObj]
    }));
    
    setNewMessage("");
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "Baik, terima kasih atas pesannya. Tim kami akan segera menindaklanjutinya.";
      if (currentChatId === 'cs') {
        replyText = "Terima kasih telah menghubungi CS RevTech. Mohon tunggu sebentar, agen kami sedang mengecek data Anda.";
      } else if (currentChatId === 'owner1') {
        replyText = "Halo kak! Terima kasih telah menghubungi The Royal Serenity. Ada lagi yang ingin ditanyakan seputar fasilitas kami?";
      }

      setChatMessages(prev => ({
        ...prev,
        [currentChatId]: [
          ...(prev[currentChatId] || []),
          { sender: 'other', text: replyText, time: t.timeJustNow }
        ]
      }));
      setIsTyping(false);
    }, 2000);
  };

  const activeChat = chatThreads.find(t => t.id === activeChatId);
  const activeMessages = chatMessages[activeChatId] || [];

  const getIconForType = (type: string) => {
    switch (type) {
      case 'success': return <FaCheckCircle className="text-green-500" />;
      case 'promo': return <FaPercentage className="text-primary" />;
      case 'info': return <FaInfoCircle className="text-orange-500" />;
      default: return <FaBell className="text-gray-500" />;
    }
  };

  const handleNotifClick = (notif: Notification) => {
    markAsRead(notif.id);
    setSelectedNotif(notif);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t.inboxTitle}</h1>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row h-[600px]">
            {/* Sidebar / Tabs */}
            <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col bg-white">
              <div className="flex border-b border-gray-100">
                <button 
                  onClick={() => setActiveTab('notifications')}
                  className={`flex-1 py-4 text-sm font-bold text-center border-b-2 transition-colors ${activeTab === 'notifications' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
                >
                  {t.inboxNotif}
                  {unreadCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{unreadCount}</span>
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('chats')}
                  className={`flex-1 py-4 text-sm font-bold text-center border-b-2 transition-colors ${activeTab === 'chats' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
                >
                  {t.inboxChat}
                </button>
              </div>

              {activeTab === 'notifications' ? (
                <div className="flex-1 overflow-y-auto">
                  <div className="p-4 flex justify-end">
                    <button 
                      onClick={() => markAllAsRead()}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      {t.markRead}
                    </button>
                  </div>
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => handleNotifClick(notif)}
                      className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-all flex gap-3 ${!notif.read ? 'bg-blue-50/30' : ''}`}
                    >
                      <div className="mt-1 flex-shrink-0">
                        {getIconForType(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 truncate">
                          {notif.title === "Promo Eksklusif Untuk Anda 🎁" ? t.notifPromoTitle : notif.title === "Pembayaran Berhasil! 🎉" ? t.notifPaySuccess : notif.title === "Selamat Datang di RevTech! 👋" ? t.notifLoginSuccess : notif.title}
                        </h3>
                        <p className="text-xs text-gray-600 truncate">
                          {notif.message.includes("Nikmati potongan s.d 30%") ? t.notifPromoMsg : notif.message.includes("Pesanan Anda untuk The Royal Serenity Villa telah dikonfirmasi") ? t.notifPaySuccessMsg : notif.message.includes("Akun Anda berhasil masuk") ? t.notifLoginSuccessMsg : notif.message}
                        </p>
                        <span className="text-[10px] text-gray-400">
                          {notif.time === "2 jam yang lalu" ? t.time2Hours : notif.time === "Baru saja" ? t.timeJustNow : notif.time}
                        </span>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="p-8 text-center text-gray-500 text-sm flex flex-col items-center justify-center h-full">
                      <div className="text-4xl mb-4 opacity-50">📭</div>
                      {t.noNotif}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto">
                  {chatThreads.map(thread => (
                    <div 
                      key={thread.id} 
                      className={`p-4 border-b border-gray-100 cursor-pointer transition-colors flex gap-3 ${activeChatId === thread.id ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
                      onClick={() => setActiveChatId(thread.id)}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
                        {thread.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                          <h3 className="font-bold text-sm text-gray-900 truncate">{thread.name}</h3>
                          <span className="text-[10px] text-gray-400">{thread.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{thread.lastMessage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Chat Window */}
            <div className="hidden md:flex w-2/3 flex-col bg-white h-full">
              <div className="p-4 border-b border-gray-100 font-bold">{activeChat?.name}</div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30">
                {activeMessages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${msg.sender === 'me' ? 'bg-primary text-white' : 'bg-white border'}`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">{msg.time}</span>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <div className="p-4 bg-white border-t border-gray-100">
                <form 
                  onSubmit={handleSendMessage}
                  className="flex items-center gap-2 bg-gray-50 rounded-full p-1 border border-gray-200"
                >
                  <input 
                    type="text" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={t.typeMsg}
                    className="flex-1 bg-transparent border-none outline-none px-4 text-sm text-gray-700"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FaPaperPlane />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Notification Detail Modal */}
      <AnimatePresence>
        {selectedNotif && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedNotif(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedNotif(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <FaTimes className="text-xl" />
              </button>
              
              <div className="flex flex-col items-center text-center mt-4">
                <div className="w-20 h-20 rounded-full bg-gray-50 border border-gray-100 shadow-inner flex items-center justify-center text-4xl mb-6">
                  {getIconForType(selectedNotif.type)}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedNotif.title === "Promo Eksklusif Untuk Anda 🎁" ? t.notifPromoTitle : selectedNotif.title === "Pembayaran Berhasil! 🎉" ? t.notifPaySuccess : selectedNotif.title === "Selamat Datang di RevTech! 👋" ? t.notifLoginSuccess : selectedNotif.title}
                </h3>
                <span className="text-sm font-medium text-gray-400 mb-6">
                  {selectedNotif.time === "2 jam yang lalu" ? t.time2Hours : selectedNotif.time === "Baru saja" ? t.timeJustNow : selectedNotif.time}
                </span>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {selectedNotif.message.includes("Nikmati potongan s.d 30%") ? t.notifPromoMsg : selectedNotif.message.includes("Pesanan Anda untuk The Royal Serenity Villa telah dikonfirmasi") ? t.notifPaySuccessMsg : selectedNotif.message.includes("Akun Anda berhasil masuk") ? t.notifLoginSuccessMsg : selectedNotif.message}
                </p>
                
                <button 
                  onClick={() => setSelectedNotif(null)}
                  className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold transition-colors"
                >
                  {t.close}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
