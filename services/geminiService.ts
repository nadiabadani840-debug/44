
import { GoogleGenAI, Type } from "@google/genai";
import type { ExampleWord } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function getExampleWords(letter: string): Promise<ExampleWord[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide 3 simple Arabic words for a child learning the letter '${letter}'. For each word, provide the word in Arabic, a simple one-sentence description in English for a child, and a single simple English keyword for finding a relevant image.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: {
                type: Type.STRING,
                description: 'The Arabic word.',
              },
              description: {
                type: Type.STRING,
                description: 'A simple one-sentence description of the word in English for a child.',
              },
              imageKeyword: {
                type: Type.STRING,
                description: 'A single, simple English keyword for finding an image related to the word (e.g., "lion", "house", "sun").',
              },
            },
            required: ["word", "description", "imageKeyword"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const words = JSON.parse(jsonText);
    return words as ExampleWord[];
  } catch (error) {
    console.error("Error fetching example words from Gemini API:", error);
    // In case of an API error, return a default list to avoid crashing the app
    return [
      { word: "خطأ", description: "Could not load examples.", imageKeyword: "error" },
    ];
  }
}
