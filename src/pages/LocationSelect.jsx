import React from 'react';
import { motion } from 'framer-motion';
import { locations } from '../data/options';

const LocationSelect = ({ data, update }) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Where are you headed?</h2>
        <p className="text-sm text-white/50">Pick the perfect backdrop location for your story</p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto pr-1 no-scrollbar">
        {locations.map((loc, idx) => {
          const Icon = loc.icon;
          const isSelected = data.location === loc.id;
          return (
            <motion.button
              key={loc.id}
              onClick={() => update(loc.id)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              whileTap={{ scale: 0.98 }}
              className={`flex flex-col items-center justify-center p-5 rounded-2xl transition-all duration-300 text-center gap-3 cursor-pointer ${
                isSelected 
                  ? 'glass-card-selected' 
                  : 'glass-card hover:bg-white/5 border border-white/5'
              }`}
            >
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ 
                  backgroundColor: isSelected ? 'rgba(255, 77, 141, 0.15)' : 'rgba(255, 255, 255, 0.05)', 
                  color: isSelected ? '#FF4D8D' : loc.color
                }}
              >
                <Icon />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">
                  {loc.label}
                </h3>
                <p className="text-[10px] text-white/45 mt-1 leading-snug line-clamp-2">
                  {loc.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default LocationSelect;
