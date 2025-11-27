import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AnimalList } from './components/AnimalList';
import { AnimalDetailModal } from './components/AnimalDetailModal';
import { ChatBot } from './components/ChatBot';
import { AnimalSummary } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalSummary | null>(null);

  // When a user searches, we clear the specific category to search globally
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory(null);
  };

  const handleGoHome = () => {
    setSelectedCategory(null);
    setSearchQuery('');
    setSelectedAnimal(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Header onLogoClick={handleGoHome} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {!selectedCategory && !searchQuery ? (
          <>
            <Hero onSearch={handleSearch} />
          </>
        ) : (
          <AnimalList 
            category={selectedCategory} 
            searchQuery={searchQuery}
            onSelectAnimal={setSelectedAnimal}
            onBack={handleGoHome}
          />
        )}
      </main>

      {selectedAnimal && (
        <AnimalDetailModal 
          animal={selectedAnimal} 
          onClose={() => setSelectedAnimal(null)} 
        />
      )}
      
      <ChatBot />

      <footer className="bg-stone-800 text-stone-300 py-6 text-center mt-12">
        <p>© {new Date().getFullYear()} ZooPedia AI. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;