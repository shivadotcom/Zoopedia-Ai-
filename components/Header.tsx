import React from 'react';

interface HeaderProps {
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button onClick={onLogoClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
            🐾
          </div>
          <span className="text-2xl font-extrabold text-stone-800 tracking-tight">ZooPedia AI</span>
        </button>
        <div className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full hidden sm:block">
          Discover Every Animal
        </div>
      </div>
    </header>
  );
};