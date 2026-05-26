import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser for processing images
  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini
  const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // API Rate Limiting: 10 requests per 15 minutes per IP
  const scanRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 requests per `window`
    message: {
      error: "Too many scans! Please wait a little bit before trying again. ✨",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // API route for scanning
  app.post("/api/scan", scanRateLimiter, async (req, res) => {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ error: "No image provided" });
    }

    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured on the server.");
      }

      const base64Data = image.split(',')[1];
      const result = await genAI.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: "Analyze this image of a waste item. Identify what it is, which recycling bin it belongs in. Choices: Blue Recycling Bin, Green Organic Bin, Black Trash Bin, Red Special Bin (Hazardous), Yellow Glass Bin, or Grey Metal Bin. Return identified item name, matching bin name from choices, a cute emoji, and specific recycling advice for a student school project. Return JSON." },
              { inlineData: { data: base64Data, mimeType: "image/jpeg" } }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              bin: { type: Type.STRING },
              emoji: { type: Type.STRING },
              advice: { type: Type.STRING },
              confidence: { type: Type.STRING }
            },
            required: ["name", "bin", "emoji", "advice", "confidence"]
          }
        }
      });

      const text = result.text;
      res.json(JSON.parse(text || "{}"));
    } catch (error: any) {
      console.error("AI Scan Error:", error);
      res.status(500).json({ error: error.message || "Failed to scan item" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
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
