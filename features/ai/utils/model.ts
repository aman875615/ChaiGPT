import { createGroq } from "@ai-sdk/groq";
import { generateText } from "ai";
import dotenv from "dotenv";

dotenv.config();

const groqApiKey = process.env.GROQ_API_KEY || "";

export const groqProvider = createGroq({
    apiKey: groqApiKey,
});

const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";

export function getChatModel(modelName?: string | null) {
    // Use Groq model; fallback any empty or legacy Gemini model names to DEFAULT_GROQ_MODEL
    const isLegacyGemini = !modelName || modelName.startsWith("gemini");
    const model = isLegacyGemini ? DEFAULT_GROQ_MODEL : modelName;
    return groqProvider(model);
}

export async function generateResponse(prompt: string) {
    const { text } = await generateText({
        model: groqProvider(DEFAULT_GROQ_MODEL),
        prompt,
    });

    return text;
}
