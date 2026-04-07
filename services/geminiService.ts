
import { GoogleGenAI, Type } from "@google/genai";
import type { Person } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "The full name of the person.",
      },
      location: {
        type: Type.STRING,
        description: "The primary location associated with the person (city, country).",
      },
      description: {
        type: Type.STRING,
        description: "A brief description of the person, including details that match the search query.",
      },
      knownFor: {
        type: Type.STRING,
        description: "What the person is primarily known for (e.g., profession, achievement).",
      },
    },
    required: ["name", "location", "description", "knownFor"],
  },
};

export const findPeople = async (name: string, place: string, additionalInfo: string): Promise<Person[]> => {
  const prompt = `
    Find people who match all the following criteria. Be precise.
    - Name: Must contain or be similar to "${name || 'any'}".
    - Location: Associated with "${place || 'any'}".
    - Additional details: Must match these characteristics: "${additionalInfo || 'any'}".

    Return a JSON array of people objects. Each object should strictly follow the defined schema.
    If no individuals are found that match all criteria, return an empty array [].
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const responseText = response.text.trim();
    if (!responseText) {
      return [];
    }

    const parsedResponse = JSON.parse(responseText);
    return parsedResponse as Person[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw new Error("The AI returned an invalid format. Please try again.");
    }
    throw new Error("Failed to fetch data from the AI service. Please check your connection or API key.");
  }
};
