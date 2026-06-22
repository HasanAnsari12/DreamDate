import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaHeart, FaHome } from 'react-icons/fa';

import DateType from './DateType';
import DateSelect from './DateSelect';
import TimeSelect from './TimeSelect';
import MoodSelect from './MoodSelect';
import LocationSelect from './LocationSelect';
import DressSelect from './DressSelect';
import FoodSelect from './FoodSelect';
import MusicSelect from './MusicSelect';
import BudgetSelect from './BudgetSelect'; // repurposed to Date Vibe
import ColorSelect from './ColorSelect';   // repurposed to Love Note

const STEPS = [
  { id: 'dateType', component: DateType, label: 'Theme' },
  { id: 'date', component: DateSelect, label: 'Date' },
  { id: 'time', component: TimeSelect, label: 'Time' },
  { id: 'mood', component: MoodSelect, label: 'Mood' },
  { id: 'location', component: LocationSelect, label: 'Location' },
  { id: 'dress', component: DressSelect, label: 'Dress Code' },
  { id: 'food', component: FoodSelect, label: 'Food' },
  { id: 'music', component: MusicSelect, label: 'Music' },
  { id: 'dateVibe', component: BudgetSelect, label: 'Date Vibe' },
  { id: 'loveNote', component: ColorSelect, label: 'Personal Love Note' },
];

function Journey() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    dateType: '',
    date: '',
    time: '',
    mood: '',
    location: '',
    dress: '',
    food: '',
    music: '',
    dateVibe: '',
    loveNote: '',
  });

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('dreamdate_form_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData(parsed);
      } catch (e) {
        console.error("Failed to parse saved data:", e);
      }
    }
  }, []);

  // Update specific selection and persist
  const handleUpdate = (field, value) => {
    setData((prev) => {
      const updated = { ...prev, [field]: value };
      localStorage.setItem('dreamdate_form_data', JSON.stringify(updated));
      return updated;
    });

    // Auto-advance for choices, skip for calendar (date) and text area (loveNote)
    if (field !== 'date' && field !== 'loveNote') {
      setTimeout(() => {
        handleNext(updatedData => {
          return updatedData[field] !== '';
        });
      }, 350);
    }
  };

  const handleNext = (customCheck = null) => {
    const currentField = STEPS[step].id;
    
    // Love Note is optional, so we allow proceeding even if empty
    const isStepValid = currentField === 'loveNote' 
      ? true 
      : (customCheck ? customCheck(data) : data[currentField] !== '');

    if (!isStepValid) return;

    if (step < STEPS.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      // Final step, move to Result
      navigate('/result');
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    } else {
      navigate('/');
    }
  };

  const ActiveStepComponent = STEPS[step].component;
  const activeField = STEPS[step].id;
  
  // Next is disabled only if the current step requires selection (loveNote is optional, so never disabled)
  const isNextDisabled = activeField === 'loveNote' ? false : !data[activeField];
  const progressPercent = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between items-center px-4 py-6 overflow-hidden">
      
      {/* Top Header Navigation */}
      <header className="relative z-10 w-full max-w-md flex justify-between items-center mb-6">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
        >
          {step === 0 ? <FaHome className="text-sm" /> : <FaChevronLeft className="text-sm" />}
        </button>

        <div className="flex flex-col items-center">
          <span className="text-[10px] tracking-[0.2em] text-pink-500 uppercase font-bold">
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="text-sm font-semibold text-white/90 mt-0.5">
            {STEPS[step].label}
          </span>
        </div>

        <button 
          onClick={() => {
            if (window.confirm("Do you want to reset and exit?")) {
              localStorage.removeItem('dreamdate_form_data');
              navigate('/');
            }
          }}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-rose-500 hover:text-rose-400 cursor-pointer"
          title="Reset"
        >
          ✕
        </button>
      </header>

      {/* Progress Bar Container */}
      <div className="relative z-10 w-full max-w-md h-1.5 bg-slate-950/80 rounded-full overflow-hidden mb-6 border border-white/5">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: '0%' }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step Selector Content */}
      <main className="relative z-10 w-full max-w-md my-auto flex-grow flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            <ActiveStepComponent 
              data={data} 
              update={(val) => handleUpdate(activeField, val)} 
            />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Button Nav */}
      <footer className="relative z-10 w-full max-w-md mt-6 flex gap-4">
        {step > 0 && (
          <button
            onClick={handlePrev}
            className="w-2/5 py-4 rounded-2xl glass-panel border border-white/10 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer hover:bg-white/5"
          >
            <FaChevronLeft className="text-xs" />
            <span>Back</span>
          </button>
        )}
        <button
          onClick={() => handleNext()}
          disabled={isNextDisabled}
          className={`flex-grow py-4 rounded-2xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
            isNextDisabled 
              ? 'bg-slate-800 text-white/35 border border-white/5 cursor-not-allowed' 
              : 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 glow-hover'
          }`}
        >
          <span>{step === STEPS.length - 1 ? 'Reveal Experience ❤️' : 'Next'}</span>
          <FaChevronRight className="text-xs" />
        </button>
      </footer>
    </div>
  );
}

export default Journey;