export interface AnimalSummary {
  name: string;
  scientificName?: string;
  category: string;
  shortDescription: string;
  imagePrompt?: string; // Prompt to generate image later
}

export interface AnimalDetail extends AnimalSummary {
  type: 'Herbivore' | 'Carnivore' | 'Omnivore' | 'Insectivore' | 'Piscivore' | 'Other';
  habitat: string;
  lifespan: string;
  size: string;
  weight: string;
  diet: string;
  dangerLevel: 'Safe' | 'Low' | 'Moderate' | 'High' | 'Extreme';
  careLevel: 'Easy' | 'Moderate' | 'Difficult' | 'Expert Only' | 'Impossible';
  description: string; // "How it lives"
  funFact: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Emoji
  color: string;
}

// Helper type for API responses
export type AnimalListResponse = AnimalSummary[];