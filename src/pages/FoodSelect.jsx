import React from 'react';
import { motion } from 'framer-motion';
import { foods } from '../data/options';

const FoodSelect = ({ data, update }) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">What is on the menu?</h2>
        <p className="text-sm text-white/50">Select the cuisine or dining type you will enjoy together</p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto pr-1 no-scrollbar">
        {foods.map((food, idx) => {
          const Icon = food.icon;
          const isSelected = data.food === food.id;
          return (
            <motion.button
              key={food.id}
              onClick={() => update(food.id)}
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
                  color: isSelected ? '#FF4D8D' : food.color
                }}
              >
                <Icon />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">
                  {food.label}
                </h3>
                <p className="text-[10px] text-white/45 mt-1 leading-snug line-clamp-2">
                  {food.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default FoodSelect;
