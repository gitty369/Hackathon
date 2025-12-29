
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getFundingInsights = async (query: string, lang: Language) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `
          You are a specialized Startup Funding Analyst for the Indian market. 
          Your goal is to help Indian founders understand funding trends, investor details, and government policies.
          Current language context: ${lang}. 
          If the user asks in an Indic language, respond in that language.
          Provide grounded, factual answers using Google Search.
          If discussing locations, be specific about Indian cities.
          Summarize complex legal or financial terms into simple, founder-friendly explanations.
        `,
      },
    });

    const text = response.text || "I couldn't generate a response. Please try again.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => ({
      title: chunk.web?.title || "Source",
      uri: chunk.web?.uri || "#"
    })) || [];

    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
