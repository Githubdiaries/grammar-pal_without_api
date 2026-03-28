import { useState } from "react";
import { Assets } from "../types";
import { FALLBACK_ASSETS } from "../constants/fallbackAssets";
import { GeminiService } from "../services/gemini";

export const useAssets = () => {
  const [assets, setAssets] = useState<Assets>({
    bg: null,
    eevee: null,
    snorlax: null,
    ash: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const gemini = new GeminiService(process.env.GEMINI_API_KEY || "");
      
      // Sequential generation to avoid hitting concurrent request limits
      const bg = await gemini.generateImage("A professional, ultra-high-resolution 3-layer parallax game environment for a 2D-platformer. Background: Cinematic snow-capped Japanese mountains and a winding river at sunrise. Midground: A steaming turquoise hot spring pool with high-detail rock textures. Foreground: A dark-stained cedar wood balcony with a light-oak bench, presented in a slight isometric 3D perspective to show depth. Style: Professional high-fidelity anime concept art, Studio Ghibli inspired, volumetric lighting, serene atmosphere, 16:9 ratio. ZERO TEXT.", "16:9");
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const eevee = await gemini.generateImage("A high-resolution, full-body digital painting of Eevee, rendered in a Studio Ghibli-inspired art style. Eevee is standing, facing forward with a bright, engaged expression. The model has clean outlines and detailed fur texture. Plain white background.", "1:1");
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const snorlax = await gemini.generateImage("A high-resolution, full-body digital painting of Snorlax, rendered in a Studio Ghibli-inspired art style. Snorlax is wide, massive, and happy. Plain white background.", "1:1");
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const ash = await gemini.generateImage("A high-resolution head-and-shoulders portrait of Ash Ketchum in a Studio Ghibli-inspired art style, with a reassuring, expert expression, set on a plain white background.", "1:1");

      setAssets({ bg, eevee, snorlax, ash });
    } catch (err: any) {
      console.error("Asset generation failed, using fallbacks:", err);
      setAssets(FALLBACK_ASSETS);
      const errMsg = typeof err === 'string' ? err : (err.message || JSON.stringify(err));
      if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota")) {
        setError("The AI generation service has reached its limit. We've loaded our beautiful classic assets for you instead!");
      } else {
        setError("We had some trouble reaching the magic generator, so we've loaded our classic assets for your journey.");
      }
    } finally {
      setLoading(false);
    }
  };

  return { assets, loading, error, generate };
};
