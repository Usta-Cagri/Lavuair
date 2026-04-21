import React from 'react';
import { Play, Cpu } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function MediaPlaceholders() {
  const { language } = useAppContext();
  const isTR = language === 'tr';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200 dark:border-slate-800">
      
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {isTR ? 'Sistem Mimarisi' : 'System Architecture'}
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          {isTR ? 'Donanım ve yazılım entegrasyon detayları.' : 'Hardware and software integration details.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Component A: Circuit Schematic Placeholder */}
        <div className="group relative w-full h-[400px] rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col items-center justify-center transition-all hover:border-primary-light dark:hover:border-primary-dark overflow-hidden cursor-pointer">
          
          {/* REPLACE this inner div with your actual schematic <img src="..." /> later */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
            <Cpu className="w-12 h-12 text-slate-400 mb-4 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors" />
            <p className="text-sm font-medium text-slate-500">
              {isTR ? 'Şema Yükleniyor...' : 'Schematic Loading...'}
            </p>
          </div>
          
        </div>

        {/* Component B: Promo Video Placeholder */}
        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden group cursor-pointer">
          
          {/* REPLACE the outer div below with a <video> or <iframe> tag later */}
          {/* Mock Video Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900" />
          
          {/* Simulated content blur/overlay */}
          <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-500" />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-6 h-6 text-white ml-1" />
            </div>
          </div>
          
        </div>

      </div>

    </div>
  );
}
