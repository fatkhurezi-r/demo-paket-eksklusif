import { useState, useEffect } from 'react';

export type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  type: 'success' | 'promo' | 'info';
  read: boolean;
};

const DEFAULT_NOTIFS: Notification[] = [
  {
    id: 1,
    title: "Promo Eksklusif Untuk Anda 🎁",
    message: "Nikmati potongan s.d 30% untuk liburan akhir pekan di Bali. Klaim sekarang sebelum kehabisan!",
    time: "2 jam yang lalu",
    type: "promo",
    read: false
  }
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('revtech_notifs');
    if (stored) {
      setNotifications(JSON.parse(stored));
    } else {
      setNotifications(DEFAULT_NOTIFS);
      localStorage.setItem('revtech_notifs', JSON.stringify(DEFAULT_NOTIFS));
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem('revtech_notifs');
      if (updated) setNotifications(JSON.parse(updated));
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('revtech_notifs_updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('revtech_notifs_updated', handleStorageChange);
    };
  }, []);

  const addNotification = (notif: Omit<Notification, 'id' | 'read' | 'time'>) => {
    const stored = localStorage.getItem('revtech_notifs');
    const current = stored ? JSON.parse(stored) : DEFAULT_NOTIFS;
    const newNotif: Notification = {
      ...notif,
      id: Date.now(),
      read: false,
      time: "Baru saja"
    };
    const updated = [newNotif, ...current];
    localStorage.setItem('revtech_notifs', JSON.stringify(updated));
    window.dispatchEvent(new Event('revtech_notifs_updated'));
  };

  const markAllAsRead = () => {
    const stored = localStorage.getItem('revtech_notifs');
    if (!stored) return;
    const current: Notification[] = JSON.parse(stored);
    const updated = current.map(n => ({ ...n, read: true }));
    localStorage.setItem('revtech_notifs', JSON.stringify(updated));
    window.dispatchEvent(new Event('revtech_notifs_updated'));
  };

  const markAsRead = (id: number) => {
    const stored = localStorage.getItem('revtech_notifs');
    if (!stored) return;
    const current: Notification[] = JSON.parse(stored);
    const updated = current.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem('revtech_notifs', JSON.stringify(updated));
    window.dispatchEvent(new Event('revtech_notifs_updated'));
  };

  const hasUnread = notifications.some(n => !n.read);

  return { notifications, addNotification, markAllAsRead, markAsRead, hasUnread };
}
