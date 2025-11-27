import { GoogleGenAI, Type, Schema, Chat } from "@google/genai";
import { AnimalDetail, AnimalSummary } from "../types";

// Ensure API Key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing. Please check your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'DUMMY_KEY_TO_PREVENT_CRASH' });

// -- Schemas --

// We wrap the array in an object for higher JSON reliability
const animalListResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    animals: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          category: { type: Type.STRING },
          shortDescription: { type: Type.STRING },
          imagePrompt: { type: Type.STRING, description: "A detailed visual description of the animal for image generation" },
        },
        required: ["name", "category", "shortDescription"],
      }
    }
  }
};

const animalDetailSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    scientificName: { type: Type.STRING },
    category: { type: Type.STRING },
    shortDescription: { type: Type.STRING },
    type: { type: Type.STRING, enum: ['Herbivore', 'Carnivore', 'Omnivore', 'Insectivore', 'Piscivore', 'Other'] },
    habitat: { type: Type.STRING },
    lifespan: { type: Type.STRING },
    size: { type: Type.STRING },
    weight: { type: Type.STRING },
    diet: { type: Type.STRING },
    dangerLevel: { type: Type.STRING, enum: ['Safe', 'Low', 'Moderate', 'High', 'Extreme'] },
    careLevel: { type: Type.STRING, enum: ['Easy', 'Moderate', 'Difficult', 'Expert Only', 'Impossible'] },
    description: { type: Type.STRING },
    funFact: { type: Type.STRING },
    imagePrompt: { type: Type.STRING },
  },
  required: ["name", "type", "habitat", "lifespan", "diet", "dangerLevel", "description", "funFact"],
};

// -- Methods --

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are ZooBot, an enthusiastic and knowledgeable zoologist AI assistant. 
      You love teaching people about animals, from household pets to wild beasts. 
      Keep your answers concise, fun, and educational. 
      If asked about dangerous animals, emphasize safety. 
      If asked about pets, emphasize responsible care.`,
    }
  });
};

export const fetchAnimalsByCategory = async (categoryName: string): Promise<AnimalSummary[]> => {
  if (!apiKey) throw new Error("API Key is missing");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `List 9 interesting, popular, or unique animals that belong to the category: "${categoryName}". 
      Ensure they are real animals. Provide simple descriptions suitable for a general audience.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: animalListResponseSchema,
        systemInstruction: "You are a helpful zoology expert. Return only JSON object with a property 'animals'.",
      }
    });
    
    const text = response.text;
    if (!text) return [];
    const data = JSON.parse(text);
    return data.animals || [];
  } catch (error) {
    console.error("Error fetching animals by category:", error);
    throw error;
  }
};

export const searchAnimals = async (query: string): Promise<AnimalSummary[]> => {
  if (!apiKey) throw new Error("API Key is missing");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find up to 9 animals that match the search query: "${query}". 
      If the query is a specific animal, list related species or subspecies. 
      If it's a trait (e.g., 'big ears'), list animals with that trait.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: animalListResponseSchema,
        systemInstruction: "You are a helpful zoology expert. Return only JSON object with a property 'animals'.",
      }
    });

    const text = response.text;
    if (!text) return [];
    const data = JSON.parse(text);
    return data.animals || [];
  } catch (error) {
    console.error("Error searching animals:", error);
    throw error;
  }
};

export const fetchAnimalDetails = async (animalName: string): Promise<AnimalDetail | null> => {
  if (!apiKey) return null;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide detailed encyclopedia information for the animal: "${animalName}".
      Use simple, easy-to-understand language.
      For 'careLevel', if it is a wild animal not suitable as a pet, set it to 'Impossible' or 'Expert Only'.
      For 'dangerLevel', assess potential harm to humans.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: animalDetailSchema,
        systemInstruction: "You are a helpful zoology expert. Return only JSON.",
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as AnimalDetail;
  } catch (error) {
    console.error("Error fetching animal details:", error);
    return null;
  }
};

export const generateAnimalImage = async (prompt: string): Promise<string | null> => {
  if (!apiKey) return null;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', 
      contents: {
        parts: [{ text: `A photorealistic, high-quality, clear educational image of: ${prompt}. Natural lighting, animal in its natural habitat.` }],
      },
      config: {} 
    });
    
    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating animal image:", error);
    return null;
  }
};