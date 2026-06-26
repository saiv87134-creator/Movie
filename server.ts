import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialize Gemini AI securely server-side to prevent startup crashes
  let ai: GoogleGenAI | null = null;
  function getGoogleGenAI() {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is required. Please configure it in your Secrets panel.");
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return ai;
  }

  // API Route for SEO Content & Keyword Generator
  app.post("/api/seo-generator", async (req, res) => {
    try {
      const { topic, keywords, language = "ar" } = req.body;
      if (!topic) {
        return res.status(400).json({ error: "Topic is required" });
      }

      const prompt = `
        You are an expert SEO Content Strategist and high-converting copywriter.
        Generate a fully optimized SEO content plan and schema package for the following topic and focus keywords:
        Topic: "${topic}"
        Keywords to target: "${keywords || 'General SEO'}"
        Language: ${language === 'ar' ? 'Arabic (العربية)' : 'English'}

        Provide the output in a strict JSON format with the following keys:
        - "seoTitle": An eye-catching, high-CTR, SEO-optimized title (under 60 characters) rich in the target keywords.
        - "metaDescription": A compelling meta description that drives organic clicks (under 160 characters) and includes a call to action.
        - "targetAudience": A brief sentence describing who this article targets and what user intent it satisfies (informational, transactional, etc.).
        - "lsiKeywords": An array of 5 related secondary/LSI keywords that will increase semantic search visibility.
        - "articleOutline": An array of headings and sub-headings (H2, H3), with a brief 1-sentence content plan for each.
        - "schemaJSON": A valid JSON-LD Schema snippet (represented as a stringified object of type Article or FAQPage depending on what fits best) to gain rich snippets on search engine results pages.
        - "fullDraft": An engaging, ready-to-publish introductory article draft (minimum 400 words) styled with clean Markdown headings (###), bullet points, and high readability, making sure to integrate the primary and secondary keywords naturally.
        - "seoScoreTips": An array of 4 custom actionable SEO tips specifically tailored to help this particular content rank #1 on search engines.

        Return ONLY the raw JSON object. Do not wrap it in markdown code blocks like \`\`\`json.
      `;

      // Get lazy-initialized client safely
      const aiClient = getGoogleGenAI();
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text received from the Gemini model");
      }

      const result = JSON.parse(responseText.trim());
      res.json(result);
    } catch (error: any) {
      console.error("Gemini API Error in /api/seo-generator:", error);
      res.status(500).json({ 
        error: "Failed to generate SEO content. Please ensure GEMINI_API_KEY is configured in your Secrets panel." 
      });
    }
  });

  // Vite middleware for development (imported dynamically)
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
