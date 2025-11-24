import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key is available, otherwise handle gracefully in calls
const ai = new GoogleGenAI({ apiKey });

export const generateWellnessTip = async (topic: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are an energetic and supportive fitness coach named 'FitBot'. 
    Give me a short, punchy, and motivating tip or advice about ${topic}. 
    Keep it under 50 words. Use emojis.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Keep pushing! You're doing great! 💪";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Stay consistent and drink water! 💧 (Offline Mode)";
  }
};

export const generateWorkoutPlan = async (userLevel: string, duration: string): Promise<string> => {
    if (!apiKey) {
      return "API Key is missing.";
    }
  
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `Create a quick ${duration} minute workout list for a ${userLevel} level fitness enthusiast. 
      Format it as a simple bulleted list. No intro text. Just the exercises.`;
  
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
  
      return response.text || "1. Jumping Jacks\n2. Pushups\n3. Squats";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Could not generate plan at this time.";
    }
  };