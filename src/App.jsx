import React from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import MediaPlaceholders from './components/MediaPlaceholders';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
        <Navbar />
        
        <main>
          <Dashboard />
          <MediaPlaceholders />
        </main>
        
        <footer className="w-full text-center py-6 text-sm text-slate-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-800">
          © {new Date().getFullYear()} Lavuair. All rights reserved.
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;
