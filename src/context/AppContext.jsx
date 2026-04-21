import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme: 'dark' or 'light'. Default to 'dark'.
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('lavuair-theme');
    return saved || 'dark';
  });

  // Language: 'tr' or 'en'. Default to 'tr'.
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('lavuair-lang');
    return saved || 'tr';
  });

  useEffect(() => {
    localStorage.setItem('lavuair-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lavuair-lang', language);
  }, [language]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'tr' ? 'en' : 'tr'));
  };

  const value = {
    theme,
    toggleTheme,
    language,
    toggleLanguage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
