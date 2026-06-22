import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  FaShareAlt, FaCopy, FaDownload, FaRedoAlt, FaHeart, 
  FaCheck, FaCalendarAlt, FaQuoteLeft, FaQuoteRight
} from 'react-icons/fa';
import { 
  deserializeData, serializeData, formatDateString, downloadMemoryCard 
} from '../utils/data';
import { 
  dateTypes, times, moods, locations, dresses, foods, musics, dateVibes 
} from '../data/options';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [planData, setPlanData] = useState(null);
  const [copied, setCopied] = useState(false);

  // Parse shareable URL query param or fallback to localStorage
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const planParam = searchParams.get('plan');

    if (planParam) {
      const decoded = deserializeData(planParam);
      if (decoded) {
        setPlanData(decoded);
        triggerCelebration();
        return;
      }
    }

    // Fallback to localStorage
    const saved = localStorage.getItem('dreamdate_form_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPlanData(parsed);
        triggerCelebration();
      } catch (e) {
        console.error("Failed to parse local plan data:", e);
      }
    }
  }, [location]);

  const triggerCelebration = () => {
    confetti({
      particleCount: 110,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#FF4D8D', '#FF85A1', '#8A2BE2', '#FFFFFF']
    });

    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#FF4D8D', '#FF85A1']
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#8A2BE2', '#FFFFFF']
      });
    }, 450);
  };

  const getShareableUrl = () => {
    if (!planData) return '';
    const serialized = serializeData(planData);
    return `${window.location.origin}/result?plan=${serialized}`;
  };

  const handleCopyLink = async () => {
    const url = getShareableUrl();
    if (!url) return;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleShare = async () => {
    const url = getShareableUrl();
    if (!url) return;

    const sharePayload = {
      title: 'Our DreamDate Experience 💖',
      text: 'I designed a special dating experience for us. See our invitation!',
      url: url
    };

    if (navigator.share) {
      try {
        await navigator.share(sharePayload);
      } catch (err) {
        console.log('Share dismissed or failed:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadCard = () => {
    if (!planData) return;
    downloadMemoryCard(planData);
  };

  const handleReset = () => {
    if (window.confirm("Ready to design a new experience?")) {
      localStorage.removeItem('dreamdate_form_data');
      navigate('/journey');
    }
  };

  if (!planData) {
    return (
      <div className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 text-center select-none">
        <div className="w-20 h-20 rounded-3xl bg-slate-900/60 border border-white/10 flex items-center justify-center text-rose-500 mb-6 text-2xl animate-pulse">
          💌
        </div>
        <h2 className="text-3xl font-extrabold mb-2 text-white">No Date Plan Found</h2>
        <p className="text-sm text-white/50 max-w-xs mb-8">
          It looks like you haven't created a date invitation yet. Let's design one together!
        </p>
        <button
          onClick={() => navigate('/journey')}
          className="w-full max-w-xs py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 cursor-pointer"
        >
          Create Invitation
        </button>
      </div>
    );
  }

  // Lookups
  const themeDetails = dateTypes.find(t => t.id === planData.dateType) || {};
  const vibeDetails = dateVibes.find(v => v.id === planData.dateVibe) || {};
  const locationDetails = locations.find(l => l.id === planData.location) || {};
  const foodDetails = foods.find(f => f.id === planData.food) || {};
  const musicDetails = musics.find(m => m.id === planData.music) || {};
  const dressDetails = dresses.find(d => d.id === planData.dress) || {};
  const moodDetails = moods.find(md => md.id === planData.mood) || {};

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center px-4 py-8 overflow-y-auto no-scrollbar">
      
      {/* Top Header */}
      <header className="relative z-10 w-full max-w-md flex justify-between items-center mb-6">
        <span className="text-xs font-bold tracking-[0.25em] text-pink-500 uppercase">DREAMDATE BOARD</span>
        <button 
          onClick={handleReset}
          className="glass-panel px-4 py-1.5 rounded-full text-xs font-bold text-white/70 hover:text-white flex items-center gap-1.5 cursor-pointer"
        >
          <FaRedoAlt className="text-[10px]" />
          <span>New Invite</span>
        </button>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-md flex flex-col gap-6 flex-grow">
        
        {/* Experience Reveal Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 18 }}
          className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
        >
          {/* Accent glow line at top */}
          <div className="w-full h-1.5 bg-gradient-to-r from-primary via-secondary to-purple-600" />
          
          <div className="p-6 flex flex-col gap-5">
            
            {/* Header Ticket Section */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ 
                    backgroundColor: themeDetails.bg || 'rgba(255, 77, 141, 0.1)', 
                    color: themeDetails.color || '#FF4D8D' 
                  }}
                >
                  {themeDetails.icon ? <themeDetails.icon /> : <FaHeart />}
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base">
                    {planData.dateType || 'Special'} Theme
                  </h3>
                  <p className="text-[10px] text-pink-400 font-semibold tracking-wider">
                    {planData.dateVibe || 'Custom Vibe'}
                  </p>
                </div>
              </div>
              
              <div className="text-right flex flex-col items-end">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10B981]" />
                <span className="text-[8px] text-white/30 uppercase tracking-widest mt-1">Confirmed</span>
              </div>
            </div>

            {/* Date and Time Banner */}
            <div className="grid grid-cols-2 gap-3 bg-slate-900/60 p-4 rounded-2xl border border-white/5">
              <div className="flex flex-col">
                <span className="text-[9px] text-white/40 uppercase tracking-wider mb-0.5">Date</span>
                <span className="text-xs font-bold text-white truncate">
                  {formatDateString(planData.date)}
                </span>
              </div>
              <div className="flex flex-col text-right border-l border-white/10 pl-3">
                <span className="text-[9px] text-white/40 uppercase tracking-wider mb-0.5">Time of Day</span>
                <span className="text-xs font-bold text-secondary">
                  {planData.time}
                </span>
              </div>
            </div>

            {/* List of Details */}
            <div className="flex flex-col gap-3.5">
              
              {/* Mood */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Mood & Vibe</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: moodDetails.color || '#10B981' }} />
                  {planData.mood}
                </span>
              </div>

              {/* Location */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Destination</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  {locationDetails.icon && <locationDetails.icon className="text-xs" style={{ color: locationDetails.color }} />}
                  {planData.location}
                </span>
              </div>

              {/* Dress Code */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Dress Code</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  {dressDetails.icon && <dressDetails.icon className="text-xs" style={{ color: dressDetails.color }} />}
                  {planData.dress}
                </span>
              </div>

              {/* Food */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">On the Menu</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  {foodDetails.icon && <foodDetails.icon className="text-xs" style={{ color: foodDetails.color }} />}
                  {planData.food}
                </span>
              </div>

              {/* Music */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Soundtrack</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  {musicDetails.icon && <musicDetails.icon className="text-xs" style={{ color: musicDetails.color }} />}
                  {planData.music}
                </span>
              </div>

              {/* Date Vibe */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/40">Selected Vibe</span>
                <span className="font-semibold text-white flex items-center gap-1.5">
                  {vibeDetails.icon && <vibeDetails.icon className="text-xs" style={{ color: vibeDetails.color }} />}
                  {planData.dateVibe}
                </span>
              </div>

            </div>

            {/* Personal Love Note Display Panel */}
            {planData.loveNote && (
              <div className="mt-2 bg-gradient-to-br from-pink-500/5 to-purple-500/5 border border-pink-500/10 rounded-2xl p-4.5 relative shadow-inner">
                <div className="flex items-center gap-1.5 mb-2.5 text-[10px] text-pink-400 font-extrabold tracking-wider">
                  <span>💌</span>
                  <span>PERSONAL NOTE SEALED INSIDE</span>
                </div>
                <div className="text-sm italic font-medium font-serif text-pink-100/90 leading-relaxed pl-2 border-l border-pink-500/20">
                  "{planData.loveNote}"
                </div>
              </div>
            )}

            {/* Stamp decoration */}
            <div className="relative border-t border-dashed border-white/15 pt-4 mt-1 flex justify-center">
              {/* Ticket side cuts */}
              <div className="absolute left-[-33px] top-[-8px] w-6 h-6 rounded-full bg-dark-bg border border-white/10" />
              <div className="absolute right-[-33px] top-[-8px] w-6 h-6 rounded-full bg-dark-bg border border-white/10" />
              
              <div className="text-[10px] text-pink-500/50 uppercase tracking-[0.25em] font-extrabold flex items-center gap-1">
                <FaHeart className="text-[8px] animate-pulse" />
                <span>CONFIRMED MEMORY</span>
                <FaHeart className="text-[8px] animate-pulse" />
              </div>
            </div>

          </div>
        </motion.div>

        {/* Romantic Sign-off Message */}
        <div className="text-center px-4 py-3 flex flex-col items-center gap-2">
          <FaQuoteLeft className="text-xs text-primary/45" />
          <p className="text-base italic text-pink-200/80 font-serif leading-relaxed">
            I don't want to plan a perfect date. I want to create a beautiful memory with you.
          </p>
          <FaQuoteRight className="text-xs text-primary/45 self-center mt-1" />
        </div>

        {/* Sharing options panel */}
        <div className="flex flex-col gap-3 relative z-10">
          
          <button
            onClick={handleDownloadCard}
            className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-extrabold flex items-center justify-center gap-3 shadow-lg shadow-pink-500/20 glow-hover cursor-pointer"
          >
            <FaDownload className="text-base" />
            <span>Download Memory Card</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCopyLink}
              className="py-4 rounded-2xl glass-panel border border-white/10 hover:bg-white/5 text-white font-bold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
            >
              {copied ? (
                <>
                  <FaCheck className="text-emerald-400 text-sm" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <FaCopy className="text-white/60 text-sm" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              onClick={handleShare}
              className="py-4 rounded-2xl glass-panel border border-white/10 hover:bg-white/5 text-white font-bold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
            >
              <FaShareAlt className="text-white/60 text-sm" />
              <span>Share Plan</span>
            </button>
          </div>

        </div>

      </main>

      {/* Watermark Footer */}
      <footer className="relative z-10 w-full max-w-md text-center mt-8">
        <p className="text-[10px] text-white/20 tracking-widest uppercase">
          DreamDate © 2026 • Designed for true connections
        </p>
      </footer>
    </div>
  );
}

export default Result;
