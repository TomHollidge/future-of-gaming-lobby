import { GoogleGenAI } from "@google/genai";

let instance: GoogleGenAI | null = null;

export function getGoogleAI(): GoogleGenAI {
  if (!instance) {
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      throw new Error("GOOGLE_AI_API_KEY is not configured");
    }
    instance = new GoogleGenAI({ apiKey });
  }
  return instance;
}
