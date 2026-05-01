import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function synthesizeWithGeminiStreaming(title: string, redditComments: string[]) {
  console.log("Synthesizing for:", title, "with", redditComments.length, "comments");
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error("CRITICAL: GEMINI_API_KEY is NOT set in process.env");
    throw new Error("GEMINI_API_KEY missing");
  }

  
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
  });

  const prompt = `
    You are the WorthWatcher Decision Engine. Analyze these REDDIT COMMENTS for "${title}":
    ${JSON.stringify(redditComments)}

    TASK:
    1. Determine a binary "WATCH" or "SKIP" verdict based on Reddit sentiment.
    2. Assign a confidence score (0-100).
    3. Provide a 1-sentence "Vibe-Check" (witty, human-sounding, opinionated).
    4. Provide a 2-word "Vibe-Tag" (e.g. "Slow Burn", "Masterful Drama").
    5. Identify a "Dealbreaker" (one reason someone might turn it off).
    6. If comments are too thin or irrelevant, set status: "too_early".
    
    RETURN JSON FORMAT ONLY:
    { 
      "verdict": "WATCH" | "SKIP", 
      "score": number, 
      "vibe_check": string, 
      "vibe_tag": string, 
      "dealbreaker": string,
      "status": "ready" | "too_early" 
    }
  `;

  try {
    const result = await model.generateContentStream(prompt);
    return result.stream;
  } catch (error) {
    console.error("Gemini API Call Failed:", error);
    throw error;
  }
}
