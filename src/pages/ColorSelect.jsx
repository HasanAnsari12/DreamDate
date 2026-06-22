import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaPen } from 'react-icons/fa';

const ColorSelect = ({ data, update }) => {
  const note = data.loveNote || '';
  const maxLength = 250;

  const handleChange = (e) => {
    const val = e.target.value;
    if (val.length <= maxLength) {
      update(val);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Write a Love Note 💌</h2>
        <p className="text-sm text-white/50">Leave a sweet promise or message for your partner</p>
      </div>

      {/* Inspirational Quote Header */}
      <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 text-center text-xs text-secondary/85 italic leading-relaxed">
        "I don't want to plan a perfect date. I want to create a beautiful memory with you."
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="glass-card p-5 rounded-3xl border border-white/5 flex flex-col gap-4 relative"
      >
        <div className="flex items-center justify-between text-xs text-white/40">
          <span className="flex items-center gap-1.5 font-semibold">
            <FaPen className="text-[10px] text-primary" />
            <span>YOUR LETTER</span>
          </span>
          <span className={note.length >= maxLength ? 'text-rose-400 font-bold' : ''}>
            {note.length} / {maxLength}
          </span>
        </div>

        <div className="relative">
          <textarea
            value={note}
            onChange={handleChange}
            placeholder="Write a sweet message..."
            className="w-full h-36 px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white font-medium text-sm focus:outline-none focus:border-primary transition-all duration-300 resize-none no-scrollbar leading-relaxed"
          />
          <div className="absolute bottom-3 right-3 text-primary/30 text-lg pointer-events-none">
            <FaHeart className="animate-pulse" />
          </div>
        </div>

        <p className="text-[10px] text-white/30 text-center italic mt-1">
          This note will be sealed in the envelope on your final memory ticket.
        </p>
      </motion.div>
    </div>
  );
};

export default ColorSelect;
