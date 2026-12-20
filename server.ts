import express, { type Request, type Response, type NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.disable("x-powered-by");

// Baseline security headers. Apply before API and static routes.
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// Bound JSON request bodies to reduce memory-exhaustion risk.
app.use(express.json({ limit: "100kb" }));

const PORT = process.env.PORT || 3000;

// In-memory token bucket. For multi-instance production deployments, replace
// with a shared Redis-backed limiter so limits apply across instances.
type Bucket = { tokens: number; updatedAt: number };
const buckets = new Map<string, Bucket>();

function tokenBucket(options: { capacity: number; refillPerSecond: number }) {
  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    let bucket = buckets.get(key) || { tokens: options.capacity, updatedAt: now };
    bucket.tokens = Math.min(
      options.capacity,
      bucket.tokens + ((now - bucket.updatedAt) / 1000) * options.refillPerSecond
    );
    bucket.updatedAt = now;

    if (bucket.tokens < 1) {
      buckets.set(key, bucket);
      res.setHeader("Retry-After", "2");
      return res.status(429).json({ error: "Too many requests. Please retry shortly." });
    }

    bucket.tokens -= 1;
    buckets.set(key, bucket);

    // Bound memory use; discard the oldest half when the map grows too large.
    if (buckets.size > 10000) {
      const entries = [...buckets.entries()].sort((a, b) => a[1].updatedAt - b[1].updatedAt);
      for (const [oldKey] of entries.slice(0, 5000)) buckets.delete(oldKey);
    }
    next();
  };
}

const chatRateLimit = tokenBucket({ capacity: 20, refillPerSecond: 20 / 60 });

// Initialize Gemini client on server side only. Never expose this key to Vite/client code.
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "d4s-archvision-ai" } },
    })
  : null;

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", aiConfigured: Boolean(ai) });
});

// AI advisory endpoint. This endpoint is not a substitute for deterministic
// regulatory evaluation or official RAJUK/BNBC approval.
app.post("/api/gemini/chat", chatRateLimit, async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({ error: "AI service is not configured on the server." });
    }

    const { message, history, contextData } = req.body ?? {};
    if (typeof message !== "string" || message.length > 10000) {
      return res.status(400).json({ error: "A message of at most 10,000 characters is required." });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter((item: any) =>
            item &&
            (item.role === "user" || item.role === "model") &&
            typeof item.content === "string"
          )
          .slice(-20)
      : [];

    const systemInstruction = `You are an architectural information assistant. Do not invent RAJUK, BNBC, DAP, CAAB, or FSCD provisions, clause numbers, or numeric limits. If an official source is not provided, clearly mark the point NEEDS_VERIFICATION. Do not claim that your response is regulatory approval.

User-supplied project context (unverified; never treat as a validated compliance result):
${contextData ? JSON.stringify(contextData).slice(0, 12000) : "No project context supplied."}`;

    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: { systemInstruction },
      history: safeHistory.map((item: any) => ({
        role: item.role,
        parts: [{ text: item.content }],
      })),
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text || "" });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate a response from the AI service." });
  }
});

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
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
