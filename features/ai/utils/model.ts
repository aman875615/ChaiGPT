import { GoogleGenAI } from "@google/genai";
import { google } from "@ai-sdk/google";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export function getChatModel(modelName?: string | null) {
    const model = modelName || "gemini-2.5-flash";
    return google(model);
}

export async function generateResponse(prompt: string) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    return response.text;
}
