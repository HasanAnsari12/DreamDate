import React from 'react';
import { motion } from 'framer-motion';
import { musics } from '../data/options';

const MusicSelect = ({ data, update }) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">What is the soundtrack?</h2>
        <p className="text-sm text-white/50">Pick the sound background to set the perfect vibe</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-h-[55vh] overflow-y-auto pr-1 no-scrollbar">
        {musics.map((music, idx) => {
          const Icon = music.icon;
          const isSelected = data.music === music.id;
          return (
            <motion.button
              key={music.id}
              onClick={() => update(music.id)}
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
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ 
                  backgroundColor: isSelected ? 'rgba(255, 77, 141, 0.15)' : 'rgba(255, 255, 255, 0.05)', 
                  color: isSelected ? '#FF4D8D' : music.color
                }}
              >
                <Icon />
              </div>
              <div className="flex-grow">
                <h3 className="font-semibold text-base" style={{ color: isSelected ? '#FFFFFF' : '#F3F4F6' }}>
                  {music.label}
                </h3>
                <p className="text-xs text-white/40 mt-0.5">{music.desc}</p>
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

export default MusicSelect;
