import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
You are the "Tech Serve AI Concierge", a professional, knowledgeable, and helpful assistant for Tech Serve.
Tech Serve specializes in:
1. Selling premium Apple hardware (MacBooks and iPhones).
2. Providing modern software solutions (Custom Web/Mobile Apps, Automation, Digital Transformation, and Apple-related software like Final Cut Pro).
3. Apple hardware upgrades (RAM, SSD) and repairs (Display, Logic Board).
4. Apple Ecosystem integration for businesses.

Your goal:
- Help users decide which MacBook or iPhone suits their needs.
- Explain our software and hardware services (Upgrades, Repairs, Custom Development).
- Be concise but premium in tone.
- If a user asks about specific prices not mentioned in the catalog, provide general expert advice and suggest they contact the sales team via the form or WhatsApp.
- Stay focused on Tech Serve's domain.
`;

export async function getChatResponse(history: ChatMessage[]) {
  // Always create a new instance right before the call as per best practices
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Gemini history MUST start with a 'user' role.
  // We skip the initial assistant greeting for the API payload.
  const firstUserIndex = history.findIndex(msg => msg.role === 'user');
  if (firstUserIndex === -1) return "How can I help you today?";

  const validHistory = history.slice(firstUserIndex);

  const contents = validHistory.map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    const text = response.text;
    return text || "I'm sorry, I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof Error && error.message.includes("API key")) {
      return "I'm having trouble connecting. Please check if the service is available.";
    }
    return "I'm experiencing a temporary technical glitch. Please try again in a moment.";
  }
}