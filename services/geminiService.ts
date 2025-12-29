
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client. Using direct process.env.API_KEY as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIAssistantResponse = async (prompt: string) => {
  try {
    // Calling generateContent with specified model and contents.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an AI assistant for Lunor, a business management platform. Help the user with data analysis, scheduling, or drafting contracts based on the information provided. Keep responses concise and professional.",
      },
    });
    // Accessing the text property directly from the response object.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
