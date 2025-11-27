import React, { useEffect, useState } from 'react';
import { fetchAnimalsByCategory, searchAnimals } from '../services/geminiService';
import { AnimalSummary } from '../types';
import { Loader } from './Loader';

interface AnimalListProps {
  category: string | null;
  searchQuery: string;
  onSelectAnimal: (animal: AnimalSummary) => void;
  onBack: () => void;
}

export const AnimalList: React.FC<AnimalListProps> = ({ category, searchQuery, onSelectAnimal, onBack }) => {
  const [animals, setAnimals] = useState<AnimalSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorType, setErrorType] = useState<'empty' | 'api' | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    const loadAnimals = async () => {
      setLoading(true);
      setErrorType(null);
      setAnimals([]);
      
      try {
        let results: AnimalSummary[] = [];
        if (searchQuery) {
          results = await searchAnimals(searchQuery);
        } else if (category) {
          results = await fetchAnimalsByCategory(category);
        }

        if (isMounted) {
          if (results && results.length > 0) {
            setAnimals(results);
          } else {
            setErrorType('empty');
          }
        }
      } catch (err) {
        console.error(err);
        if (isMounted) setErrorType('api');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadAnimals();

    return () => { isMounted = false; };
  }, [category, searchQuery]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader text="Scouring the wild..." />
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-20">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-stone-200 rounded-full transition-colors text-stone-600"
          aria-label="Back"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-3xl font-bold text-stone-800 capitalize truncate">
          {searchQuery ? `Results for "${searchQuery}"` : `${category}`}
        </h2>
      </div>

      {errorType === 'api' && (
         <div className="text-center py-12 bg-red-50 rounded-2xl border border-red-100">
           <div className="text-4xl mb-3">⚠️</div>
           <h3 className="text-xl font-bold text-red-600 mb-2">Something went wrong</h3>
           <p className="text-red-500 mb-4">We couldn't connect to our wildlife database.</p>
           <button onClick={() => window.location.reload()} className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors">
             Try Again
           </button>
         </div>
      )}

      {errorType === 'empty' && (
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-stone-50 rounded-3xl border-2 border-dashed border-stone-200 text-center">
          <div className="text-6xl mb-6 opacity-80">🦁❓</div>
          <h3 className="text-2xl font-bold text-stone-700 mb-3">
             No animals found
          </h3>
          <p className="text-stone-500 max-w-md mx-auto leading-relaxed mb-8">
             We couldn't find any animals matching <strong>"{searchQuery}"</strong>. 
             <br/>
             Try checking your spelling, using broader terms (like "Big Cats"), or explore a category from the home page.
          </p>
          <button 
            onClick={onBack} 
            className="px-8 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 hover:shadow-xl transition-all transform hover:-translate-y-0.5"
          >
            Go Back & Explore Categories
          </button>
        </div>
      )}

      {!errorType && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {animals.map((animal, idx) => (
            <div 
              key={idx}
              onClick={() => onSelectAnimal(animal)}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-stone-100 flex flex-col h-full group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-green-600 transition-colors">{animal.name}</h3>
                  {animal.scientificName && (
                    <p className="text-xs text-stone-500 italic">{animal.scientificName}</p>
                  )}
                </div>
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-lg group-hover:bg-green-600 group-hover:text-white transition-colors">
                  ➜
                </div>
              </div>
              <p className="text-stone-600 text-sm mb-4 flex-grow leading-relaxed">
                {animal.shortDescription}
              </p>
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 bg-stone-100 text-stone-600 text-xs font-semibold rounded-full uppercase tracking-wider">
                  {animal.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};