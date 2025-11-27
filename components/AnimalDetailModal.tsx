import React, { useEffect, useState, useRef } from 'react';
import { fetchAnimalDetails, generateAnimalImage } from '../services/geminiService';
import { AnimalDetail, AnimalSummary } from '../types';
import { Loader } from './Loader';
import { PLACEHOLDER_IMAGE, DANGER_COLOR_MAP, CARE_COLOR_MAP } from '../constants';

interface AnimalDetailModalProps {
  animal: AnimalSummary;
  onClose: () => void;
}

export const AnimalDetailModal: React.FC<AnimalDetailModalProps> = ({ animal, onClose }) => {
  const [details, setDetails] = useState<AnimalDetail | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(true);
  
  // We no longer track loadingImage separately in a blocking way because we want to show the partial state if needed,
  // but for the best UX, we initiate both requests at once.
  
  useEffect(() => {
    let isMounted = true;
    
    const loadContent = async () => {
      setLoadingDetails(true);
      
      // Parallel execution:
      // 1. Fetch text details
      const detailsPromise = fetchAnimalDetails(animal.name);
      
      // 2. Start generating image immediately using the name. 
      // We don't wait for the detailed prompt to save time (~3-4 seconds saved).
      const imagePromise = generateAnimalImage(
        `${animal.name} animal, realistic wildlife photography, detailed, natural habitat`
      );

      const [detailsData, imageResult] = await Promise.all([detailsPromise, imagePromise]);

      if (isMounted) {
        setDetails(detailsData);
        if (imageResult) {
          setImageUrl(imageResult);
        }
        setLoadingDetails(false);
      }
    };

    loadContent();

    return () => { isMounted = false; };
  }, [animal.name]);

  if (!animal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-5xl h-[90vh] overflow-hidden shadow-2xl flex flex-col relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-stone-800 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {loadingDetails ? (
          <div className="flex-grow flex items-center justify-center">
            <Loader text="Consulting the encyclopedia & Painting portrait..." />
          </div>
        ) : !details ? (
          <div className="p-12 text-center flex flex-col items-center justify-center h-full">
            <h3 className="text-xl font-bold text-red-500">Could not load details.</h3>
            <button onClick={onClose} className="mt-4 px-6 py-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors">Close</button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row h-full overflow-y-auto lg:overflow-hidden">
            
            {/* Left: Image Section */}
            <div className="lg:w-1/2 bg-stone-100 flex flex-col">
              <div className="relative flex-grow min-h-[300px] lg:min-h-0 bg-stone-200 flex items-center justify-center overflow-hidden group">
                {!imageUrl ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-500 gap-3">
                     <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                     <span className="text-sm font-medium animate-pulse">Finalizing image...</span>
                  </div>
                ) : (
                  <img 
                    src={imageUrl} 
                    alt={details.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                {/* Type Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-black/50 backdrop-blur-md text-white rounded-full text-sm font-bold uppercase tracking-wider border border-white/20 shadow-lg">
                    {details.type}
                  </span>
                </div>
              </div>
              
              {/* Fun Fact */}
              <div className="p-6 bg-yellow-50 border-t border-yellow-100">
                <p className="text-sm font-bold text-yellow-800 uppercase mb-2 flex items-center gap-2">
                  <span className="text-xl">💡</span> Fun Fact
                </p>
                <p className="text-stone-800 italic leading-relaxed">"{details.funFact}"</p>
              </div>
            </div>

            {/* Right: Info Section */}
            <div className="lg:w-1/2 p-8 lg:overflow-y-auto custom-scrollbar">
              <div className="mb-6">
                <h2 className="text-4xl font-extrabold text-stone-900 mb-1 leading-tight">{details.name}</h2>
                <p className="text-lg text-stone-500 italic font-serif">{details.scientificName}</p>
              </div>

              <div className="prose prose-stone mb-8">
                <h3 className="text-lg font-bold text-stone-800 mb-2 uppercase tracking-wide border-l-4 border-green-500 pl-3">How it lives</h3>
                <p className="text-stone-700 leading-relaxed text-lg">{details.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <InfoCard label="Habitat" value={details.habitat} icon="🌍" />
                <InfoCard label="Diet" value={details.diet} icon="🍽️" />
                <InfoCard label="Size" value={details.size} icon="📏" />
                <InfoCard label="Lifespan" value={details.lifespan} icon="⏳" />
                <InfoCard label="Weight" value={details.weight} icon="⚖️" />
              </div>

              <div className="space-y-6 bg-stone-50 p-6 rounded-2xl border border-stone-100">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-stone-700">Danger Level</span>
                    <span className={`px-2 py-0.5 rounded text-white text-xs font-bold uppercase ${DANGER_COLOR_MAP[details.dangerLevel] || 'bg-gray-500'}`}>
                      {details.dangerLevel}
                    </span>
                  </div>
                  <ProgressBar level={details.dangerLevel} type="danger" />
                </div>

                <div>
                   <div className="flex justify-between mb-1">
                    <span className="font-bold text-stone-700">Pet Care Level</span>
                    <span className={`font-bold text-sm ${CARE_COLOR_MAP[details.careLevel] || 'text-stone-500'}`}>
                      {details.careLevel}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500">
                    {details.careLevel === 'Impossible' || details.careLevel === 'Expert Only' 
                      ? "Not suitable as a household pet." 
                      : "Requires dedication and specific environment."}
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const InfoCard: React.FC<{ label: string; value: string; icon: string }> = ({ label, value, icon }) => (
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-full bg-green-50 flex-shrink-0 flex items-center justify-center text-xl shadow-sm">
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-stone-800 font-semibold leading-tight">{value}</p>
    </div>
  </div>
);

const ProgressBar: React.FC<{ level: string; type: 'danger' | 'care' }> = ({ level, type }) => {
  let percent = 20;
  if (type === 'danger') {
    const map: Record<string, number> = { 'Safe': 5, 'Low': 25, 'Moderate': 50, 'High': 75, 'Extreme': 100 };
    percent = map[level] || 50;
  }
  
  return (
    <div className="w-full bg-stone-200 rounded-full h-3 overflow-hidden">
      <div 
        className={`h-full transition-all duration-1000 ease-out rounded-full ${
          type === 'danger' ? 'bg-gradient-to-r from-green-400 via-yellow-400 to-red-500' : 'bg-blue-500'
        }`}
        style={{ width: `${percent}%` }}
      ></div>
    </div>
  );
};