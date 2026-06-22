import React from 'react';
import { motion } from 'framer-motion';
import { dateTypes } from '../data/options';

const DateType = ({ data, update }) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">What is the vibe of this date?</h2>
        <p className="text-sm text-white/50">Select a theme to set the mood for your experience</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-h-[55vh] overflow-y-auto pr-1 no-scrollbar">
        {dateTypes.map((type, idx) => {
          const Icon = type.icon;
          const isSelected = data.dateType === type.id;
          return (
            <motion.button
              key={type.id}
              onClick={() => update(type.id)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-5 p-4.5 rounded-2xl transition-all duration-300 text-left cursor-pointer ${
                isSelected 
                  ? 'glass-card-selected' 
                  : 'glass-card hover:bg-white/5 border border-white/5'
              }`}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ 
                  backgroundColor: type.bg, 
                  color: type.color,
                  boxShadow: isSelected ? `0 0 15px ${type.color}40` : 'none'
                }}
              >
                <Icon />
              </div>
              <div className="flex-grow">
                <h3 className="font-semibold text-base" style={{ color: isSelected ? '#FFFFFF' : '#F3F4F6' }}>
                  {type.label}
                </h3>
                <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{type.desc}</p>
              </div>
              {isSelected && (
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-white font-bold">
                  ✓
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default DateType;
