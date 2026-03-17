import { GoogleGenerativeAI } from "@google/generative-ai";

// We'll prioritize the API key from a safe source (like a direct prompt or env)
// For now, we'll look for NEXT_PUBLIC_GEMINI_API_KEY
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

const genAI = new GoogleGenerativeAI(API_KEY);

export async function explainError(code: string, language: string, errorMessage: string) {
  if (!API_KEY) {
    throw new Error("Gemini API Key is missing. Please provide one to use AI features.");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are an expert programming tutor. A student is learning ${language} and got an error.
      
      Code:
      \`\`\`${language}
      ${code}
      \`\`\`
      
      Error Message:
      ${errorMessage}
      
      Please:
      1. Briefly explain what the error means in simple terms.
      2. Identify the exact line or logic cause.
      3. Provide a corrected version of the code snippet.
      
      Keep the explanation concise and encouraging.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini AI error:", error);
    throw new Error("Failed to generate AI explanation. Please check your API key and connection.");
  }
}
