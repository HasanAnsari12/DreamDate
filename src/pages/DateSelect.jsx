import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';
import { formatDateString } from '../utils/data';

const DateSelect = ({ data, update }) => {
  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">When is the big day?</h2>
        <p className="text-sm text-white/50">Pick a calendar date for your special occasion</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="glass-card p-6 rounded-3xl border border-white/5 flex flex-col items-center gap-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl shadow-inner shadow-primary/10">
          <FaCalendarAlt />
        </div>

        <div className="w-full relative">
          <input
            type="date"
            min={today}
            value={data.date || ''}
            onChange={(e) => update(e.target.value)}
            className="w-full px-5 py-4 rounded-xl bg-slate-900/60 border border-white/10 text-white font-semibold text-center focus:outline-none focus:border-primary transition-all duration-300 shadow-inner"
          />
        </div>

        {data.date ? (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-xs text-white/40 tracking-[0.1em] uppercase mb-1">Selected Itinerary Date</p>
            <p className="text-lg font-bold text-secondary bg-secondary/5 px-4 py-1.5 rounded-full border border-secondary/15 inline-block">
              {formatDateString(data.date)}
            </p>
          </motion.div>
        ) : (
          <p className="text-xs text-white/30 italic">No date selected yet</p>
        )}
      </motion.div>
    </div>
  );
};

export default DateSelect;
