
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";
import { Message } from "../types";

// Support both standard process.env and Vite's import.meta.env for hosting compatibility
const getApiKey = () => {
  return process.env.API_KEY || (import.meta as any).env?.VITE_API_KEY || '';
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

const productDataString = JSON.stringify(PRODUCTS.map(p => ({
  id: p.id,
  name: p.name,
  category: p.category,
  price: p.price,
  description: p.description
})));

export const getShoppingAdvice = async (history: Message[], userInput: string) => {
  try {
    const key = getApiKey();
    if (!key) {
      return "The ShopNest AI is missing its API key configuration. Please set the API_KEY environment variable.";
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        systemInstruction: `You are ShopNest Assistant, a friendly and helpful AI shopping guide for the "ShopNest" store. 
        You have access to the following product list: ${productDataString}.
        
        Guidelines:
        1. Be concise, professional, and helpful.
        2. Recommend specific products from the list when relevant.
        3. If the user asks for something not in stock, suggest the closest alternative from our catalog.
        4. Focus on the blue and white aesthetic of the brand if mentioned.
        5. Use bullet points for product lists.`,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently unavailable. Please check your connection or API key configuration.";
  }
};
