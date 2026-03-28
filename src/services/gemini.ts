import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor(apiKey: string) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  private async generateWithRetry(params: any, retries = 5, delay = 3000): Promise<any> {
    try {
      return await this.ai.models.generateContent(params);
    } catch (err: any) {
      const errMsg = typeof err === 'string' ? err : (err.message || JSON.stringify(err));
      const isRateLimited = errMsg.includes("429") || err.status === 429 || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota");
      
      if (isRateLimited && retries > 0) {
        console.log(`Rate limited or quota hit. Retrying in ${delay}ms... (${retries} retries left)`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.generateWithRetry(params, retries - 1, delay * 2);
      }
      throw err;
    }
  }

  async generateImage(prompt: string, aspectRatio: string = "16:9"): Promise<string | null> {
    try {
      const res = await this.generateWithRetry({
        model: "gemini-2.5-flash-image",
        contents: [{ text: prompt }],
        config: { imageConfig: { aspectRatio } }
      });

      if (!res?.candidates?.[0]?.content?.parts) return null;
      for (const part of res.candidates[0].content.parts) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
      }
      return null;
    } catch (err) {
      console.error("Gemini image generation failed:", err);
      throw err;
    }
  }
}
