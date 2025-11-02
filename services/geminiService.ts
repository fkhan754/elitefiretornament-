
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chat: Chat | null = null;

export const startChat = () => {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: 'You are a helpful assistant for the Elite Fire Tournaments website. Be friendly, concise, and focus on answering questions about the tournaments, registration, and rules. The tournaments are for the game Free Fire.',
            },
        });
    }
    return chat;
};
