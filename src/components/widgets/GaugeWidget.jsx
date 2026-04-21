import React from 'react';
import Sparkline from './Sparkline';
import { motion } from 'framer-motion';

export default function GaugeWidget({ title, value, unit, historyData, dataKey, color, description }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface-light dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{description}</p>
        </div>
      </div>
      
      <div className="mt-6 flex items-baseline gap-2">
        <span 
          className="text-6xl font-bold tracking-tighter"
          style={{ color }}
        >
          {value}
        </span>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{unit}</span>
      </div>

      <Sparkline data={historyData} dataKey={dataKey} color={color} />
    </motion.div>
  );
}
