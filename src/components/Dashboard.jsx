import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, AlertCircle } from 'lucide-react';
import { useAirQuality, CONNECTION_STATES } from '../hooks/useAirQuality';
import { useAppContext } from '../context/AppContext';
import GaugeWidget from './widgets/GaugeWidget';

export default function Dashboard() {
  const { connectionState, data } = useAirQuality();
  const { language } = useAppContext();

  const isTR = language === 'tr';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Dynamic Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {isTR ? 'Hava Kalitesi' : 'Air Quality'}
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          {isTR ? 'Gerçek zamanlı ESP32 sensör verisi.' : 'Real-time ESP32 sensor data.'}
        </p>
      </div>

      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          
          {/* SEARCHING STATE */}
          {connectionState === CONNECTION_STATES.SEARCHING && (
            <motion.div
              key="searching"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="relative">
                <div className="w-16 h-16 bg-primary-light/20 dark:bg-primary-dark/20 rounded-full animate-ping absolute inset-0"></div>
                <div className="w-16 h-16 bg-primary-light dark:bg-primary-dark rounded-full flex items-center justify-center relative z-10">
                  <Radio className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>
              <p className="mt-6 text-lg font-medium text-slate-600 dark:text-slate-300">
                {isTR ? 'ESP32 Modülü Aranıyor...' : 'Searching for ESP32 Module...'}
              </p>
            </motion.div>
          )}

          {/* LIVE OR DISCONNECTED STATE */}
          {(connectionState === CONNECTION_STATES.LIVE || connectionState === CONNECTION_STATES.DISCONNECTED) && (
            <motion.div
              key="data"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: connectionState === CONNECTION_STATES.DISCONNECTED ? 0.5 : 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              {/* Disconnected Banner */}
              <AnimatePresence>
                {connectionState === CONNECTION_STATES.DISCONNECTED && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-8"
                  >
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-center gap-3 text-red-600 dark:text-red-400">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <p className="font-medium">
                        {isTR ? 'Bağlantı Koptu. Yeniden Bağlanılıyor...' : 'Connection Lost. Reconnecting...'}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Data Widgets Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GaugeWidget
                  title="PM2.5"
                  description={isTR ? 'İnce Partikül Madde' : 'Fine Particulate Matter'}
                  value={data.pm25}
                  unit="µg/m³"
                  historyData={data.history}
                  dataKey="pm25"
                  color="#3b82f6" // blue-500
                />
                <GaugeWidget
                  title="PM10"
                  description={isTR ? 'Kaba Partikül Madde' : 'Coarse Particulate Matter'}
                  value={data.pm10}
                  unit="µg/m³"
                  historyData={data.history}
                  dataKey="pm10"
                  color="#8b5cf6" // violet-500
                />
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
