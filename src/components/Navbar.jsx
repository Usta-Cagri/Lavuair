import React from 'react';
import { Sun, Moon, Wind } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme, language, toggleLanguage } = useAppContext();

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-surface-light/70 dark:bg-surface-dark/70 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-light to-blue-300 dark:from-primary-dark dark:to-blue-600 flex items-center justify-center">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-slate-900 dark:text-slate-100">
              Lavuair
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="text-sm font-semibold px-3 py-1.5 rounded-full transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
            >
              {language === 'tr' ? 'TR' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full transition-colors hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
