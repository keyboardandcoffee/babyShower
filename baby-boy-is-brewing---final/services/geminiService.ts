
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBabyBlessing = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a very short, sweet, coffee-themed baby shower blessing for a baby boy named ${name || 'the little one'}. Keep it under 30 words. Mention something about brewing or coffee beans.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text || "May your little one's life be full of warmth and wonderful aroma, just like a perfect morning brew.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A new blend is almost here, full of warmth and love!";
  }
};
