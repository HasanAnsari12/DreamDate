import React from 'react';
import { 
  FaHeart, FaCompass, FaSmile, FaGift, FaHourglassStart, 
  FaSun, FaCloudSun, FaGlassMartiniAlt, FaMoon, 
  FaLeaf, FaLaughSquint, FaGrinHearts, FaBolt, 
  FaCoffee, FaBuilding, FaFilm, FaLeaf as FaTree, FaUmbrellaBeach, FaCar, 
  FaTshirt, FaCrown, FaPalette, FaMusic, FaHeadphones,
  FaPizzaSlice, FaUtensils, FaIceCream,
  FaWallet, FaCoins, FaMoneyBillWave, FaGem, FaInfinity
} from 'react-icons/fa';
import { GiBowTie } from 'react-icons/gi';

export const dateTypes = [
  { id: 'Romantic', label: 'Romantic', desc: 'Candlelight, soft music, and deep eyes.', icon: FaHeart, color: '#FF4D8D', bg: 'rgba(255, 77, 141, 0.1)' },
  { id: 'Adventure', label: 'Adventure', desc: 'Heart-pumping thrills and outdoor fun.', icon: FaCompass, color: '#00D2FC', bg: 'rgba(0, 210, 252, 0.1)' },
  { id: 'Cute', label: 'Cute', desc: 'Simple, sweet, and giggles all around.', icon: FaSmile, color: '#FFB800', bg: 'rgba(255, 184, 0, 0.1)' },
  { id: 'Surprise', label: 'Surprise', desc: 'Unexpected twists to keep them guessing.', icon: FaGift, color: '#AD00FF', bg: 'rgba(173, 0, 255, 0.1)' },
  { id: 'Anniversary', label: 'Anniversary', desc: 'Celebrating milestones and forever.', icon: FaCrown, color: '#FF7A00', bg: 'rgba(255, 122, 0, 0.1)' }
];

export const times = [
  { id: 'Morning', label: 'Morning', desc: '8:00 AM - Early breeze & coffee', icon: FaSun, color: '#FFD600', bg: 'rgba(255, 214, 0, 0.1)' },
  { id: 'Afternoon', label: 'Afternoon', desc: '1:00 PM - Sunny lunch & vibes', icon: FaCloudSun, color: '#FF9E00', bg: 'rgba(255, 158, 0, 0.1)' },
  { id: 'Evening', label: 'Evening', desc: '5:00 PM - Sunset & conversations', icon: FaGlassMartiniAlt, color: '#FF4D8D', bg: 'rgba(255, 77, 141, 0.1)' },
  { id: 'Night', label: 'Night', desc: '8:00 PM - Starry skies & candlelight', icon: FaMoon, color: '#8A2BE2', bg: 'rgba(138, 43, 226, 0.1)' }
];

export const moods = [
  { id: 'Calm', label: 'Calm', desc: 'Chill, peaceful, and slow-paced.', icon: FaLeaf, color: '#00E676', bg: 'rgba(0, 230, 118, 0.1)' },
  { id: 'Funny', label: 'Funny', desc: 'Jokes, playfulness, and loud laughter.', icon: FaLaughSquint, color: '#FFD600', bg: 'rgba(255, 214, 0, 0.1)' },
  { id: 'Romantic', label: 'Romantic', desc: 'Warm embraces and sweet whispers.', icon: FaGrinHearts, color: '#FF4D8D', bg: 'rgba(255, 77, 141, 0.1)' },
  { id: 'Energetic', label: 'Energetic', desc: 'High vibes, active, and exploring.', icon: FaBolt, color: '#00D2FC', bg: 'rgba(0, 210, 252, 0.1)' }
];

export const locations = [
  { id: 'Cafe', label: 'Cafe', desc: 'Cozy corners and warm brews.', icon: FaCoffee, color: '#A16207' },
  { id: 'Rooftop', label: 'Rooftop', desc: 'Skyline views and fresh air.', icon: FaBuilding, color: '#FF4D8D' },
  { id: 'Movie', label: 'Movie', desc: 'Popcorn and hands touching.', icon: FaFilm, color: '#E11D48' },
  { id: 'Garden', label: 'Garden', desc: 'Scenic walks among flowers.', icon: FaTree, color: '#16A34A' },
  { id: 'Beach', label: 'Beach', desc: 'Waves splashing on your feet.', icon: FaUmbrellaBeach, color: '#0284C7' },
  { id: 'Long Drive', label: 'Long Drive', desc: 'Music on, open roads, and you.', icon: FaCar, color: '#4F46E5' }
];

export const dresses = [
  { id: 'Casual', label: 'Casual', desc: 'Comfortable yet stylish.', icon: FaTshirt, color: '#94A3B8' },
  { id: 'Elegant', label: 'Elegant', desc: 'Classy, sharp, and head-turning.', icon: GiBowTie, color: '#FF4D8D' },
  { id: 'Traditional', label: 'Traditional', desc: 'Ethnic wear with grace.', icon: FaCrown, color: '#F59E0B' },
  { id: 'Streetwear', label: 'Streetwear', desc: 'Cool, urban, and modern.', icon: FaPalette, color: '#10B981' }
];

export const foods = [
  { id: 'Pizza', label: 'Pizza', desc: 'Cheesy slices of happiness.', icon: FaPizzaSlice, color: '#EF4444' },
  { id: 'Pasta', label: 'Pasta', desc: 'Creamy, saucy comfort food.', icon: FaUtensils, color: '#F59E0B' },
  { id: 'Coffee', label: 'Coffee', desc: 'Sip, talk, and repeat.', icon: FaCoffee, color: '#B45309' },
  { id: 'Dessert', label: 'Dessert', desc: 'Sweet treats for sweet moments.', icon: FaIceCream, color: '#EC4899' },
  { id: 'Indian', label: 'Indian', desc: 'Spices, curries, and rich flavors.', icon: FaUtensils, color: '#D97706' },
  { id: 'Italian', label: 'Italian', desc: 'Pasta, garlic bread, and wine.', icon: FaUtensils, color: '#10B981' }
];


export const musics = [
  { id: 'Romantic', label: 'Romantic', desc: 'Melodies that make you lean in.', icon: FaHeart, color: '#FF4D8D' },
  { id: 'Lofi', label: 'Lofi', desc: 'Chill beats to relax the mind.', icon: FaHeadphones, color: '#818CF8' },
  { id: 'Bollywood', label: 'Bollywood', desc: 'Desi tracks to hum along.', icon: FaMusic, color: '#F59E0B' },
  { id: 'Jazz', label: 'Jazz', desc: 'Smooth sax and classy vibes.', icon: FaGlassMartiniAlt, color: '#10B981' }
];

export const dateVibes = [
  { id: 'Cozy & Simple', label: 'Cozy & Simple', desc: 'Warm cups, quiet talk, and high comfort.', icon: FaCoffee, color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)' },
  { id: 'Elegant Evening', label: 'Elegant Evening', desc: 'Premium dining, city lights, and class.', icon: FaGlassMartiniAlt, color: '#FF4D8D', bg: 'rgba(255, 77, 141, 0.1)' },
  { id: 'Romantic Classic', label: 'Romantic Classic', desc: 'Candlelight, flowers, and locking eyes.', icon: FaHeart, color: '#EC4899', bg: 'rgba(236, 72, 153, 0.1)' },
  { id: 'Magical Night', label: 'Magical Night', desc: 'Starry skies, deep thoughts, and wonder.', icon: FaMoon, color: '#8A2BE2', bg: 'rgba(138, 43, 226, 0.1)' },
  { id: 'Adventure Escape', label: 'Adventure Escape', desc: 'Off the grid, sunset breeze, and exploration.', icon: FaCompass, color: '#00D2FC', bg: 'rgba(0, 210, 252, 0.1)' }
];

