"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type SettingsContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  currency: string;
  setCurrency: (curr: string) => void;
  savedItems: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState('ID');
  const [currency, setCurrencyState] = useState('IDR');
  const [savedItems, setSavedItems] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedLang = localStorage.getItem('revtech_lang');
    const savedCurr = localStorage.getItem('revtech_curr');
    const savedList = localStorage.getItem('revtech_saved');
    if (savedLang) setLanguageState(savedLang);
    if (savedCurr) setCurrencyState(savedCurr);
    if (savedList) {
      try {
        setSavedItems(JSON.parse(savedList));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('revtech_lang', lang);
  };

  const setCurrency = (curr: string) => {
    setCurrencyState(curr);
    localStorage.setItem('revtech_curr', curr);
  };

  const toggleSaved = (id: string) => {
    setSavedItems((prev) => {
      const newSaved = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      localStorage.setItem('revtech_saved', JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const isSaved = (id: string) => {
    return savedItems.includes(id);
  };

  if (!isMounted) return <>{children}</>;

  return (
    <SettingsContext.Provider value={{ language, setLanguage, currency, setCurrency, savedItems, toggleSaved, isSaved }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    // Return default values if used outside provider (e.g. initial render)
    return { language: 'ID', setLanguage: () => {}, currency: 'IDR', setCurrency: () => {}, savedItems: [], toggleSaved: () => {}, isSaved: () => false };
  }
  return context;
};
