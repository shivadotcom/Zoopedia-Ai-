import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryGridProps {
  onSelectCategory: (id: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.name)}
          className={`
            ${category.color} 
            border-2 
            hover:shadow-lg hover:-translate-y-1 
            transition-all duration-300 
            rounded-2xl p-6 flex flex-col items-center justify-center gap-4 group
          `}
        >
          <span className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
            {category.icon}
          </span>
          <span className="font-bold text-lg tracking-wide">{category.name}</span>
        </button>
      ))}
    </div>
  );
};