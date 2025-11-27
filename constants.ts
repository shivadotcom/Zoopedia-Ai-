import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'mammals', name: 'Mammals', icon: '🦁', color: 'bg-amber-100 border-amber-300 text-amber-800' },
  { id: 'birds', name: 'Birds', icon: '🦅', color: 'bg-sky-100 border-sky-300 text-sky-800' },
  { id: 'reptiles', name: 'Reptiles', icon: '🦎', color: 'bg-emerald-100 border-emerald-300 text-emerald-800' },
  { id: 'amphibians', name: 'Amphibians', icon: '🐸', color: 'bg-lime-100 border-lime-300 text-lime-800' },
  { id: 'fish', name: 'Fish', icon: '🐠', color: 'bg-cyan-100 border-cyan-300 text-cyan-800' },
  { id: 'insects', name: 'Insects', icon: '🐞', color: 'bg-rose-100 border-rose-300 text-rose-800' },
  { id: 'marine', name: 'Marine Life', icon: '🐋', color: 'bg-blue-100 border-blue-300 text-blue-800' },
  { id: 'mythical', name: 'Mythical', icon: '🐉', color: 'bg-purple-100 border-purple-300 text-purple-800' },
];

export const PLACEHOLDER_IMAGE = "https://picsum.photos/400/300";

export const DANGER_COLOR_MAP = {
  'Safe': 'bg-green-500',
  'Low': 'bg-blue-500',
  'Moderate': 'bg-yellow-500',
  'High': 'bg-orange-500',
  'Extreme': 'bg-red-600',
};

export const CARE_COLOR_MAP = {
  'Easy': 'text-green-600',
  'Moderate': 'text-yellow-600',
  'Difficult': 'text-orange-600',
  'Expert Only': 'text-red-600',
  'Impossible': 'text-stone-500', // Grey for wild animals
};