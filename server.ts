import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize Gemini client on server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API endpoint for BNBC / RAJUK architectural advisory & zoning analysis
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history, contextData } = req.body;

    const systemInstruction = `You are an expert Chief Architect, Urban Planner, and BNBC (Bangladesh National Building Code) & RAJUK Compliance Officer in Bangladesh. 
You advise architects and engineers on Floor Area Ratio (FAR), maximum ground coverage (MGC), setbacks, building height limits, road width calculations, zoning regulations (residential, commercial, mixed-use, industrial), fire safety, parking requirements, and structural safety as per BNBC 2020 and RAJUK/CDA/RDA/KDA bylaws.

Current Project Context:
${contextData ? JSON.stringify(contextData, null, 2) : "No active project loaded."}

Provide professional, accurate, and structured advice in Markdown. Mention relevant BNBC chapters or RAJUK bylaws where applicable. Be precise and helpful for professional architects and civil engineers in Bangladesh.`;

    // Format history or just use generateContent / chat
    const chat = ai.chats.create({
      model: "gemini-4-hydrogen",
      config: {
        systemInstruction,
      },
    });

    // If history is provided, we could append it or just send message
    const response = await chat.sendMessage({
      message: message || "Analyze current project compliance.",
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate response from Gemini AI." });
  }
});

// Vite middleware setup in development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
