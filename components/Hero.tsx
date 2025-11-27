import React, { useState } from 'react';

interface HeroProps {
  onSearch: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
        <svg width="400" height="400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight">
          Discover the Amazing World of Animals
        </h1>
        <p className="text-lg sm:text-xl text-green-50 mb-8 font-medium">
          From the deepest oceans to the highest peaks, find information about every animal ever discovered.
        </p>
        
        <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Lion, Pangolin, Blue Whale..."
            className="w-full pl-6 pr-14 py-4 rounded-full text-stone-800 text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300 transition-shadow"
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bottom-2 bg-green-600 hover:bg-green-700 text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors"
            aria-label="Search"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};