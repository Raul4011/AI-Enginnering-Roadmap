import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL,
  apiKey: process.env.OPENROUTER_API_KEY,
});

// endpoint chat
app.post("/chat", async (req, res) => {
  const { messages } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages,
      temperature: 0.7,
    });

    res.json({
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    res.status(500).json({ error: "Error en LLM" });
  }
});

app.listen(3001, () => {
  console.log("API running on http://localhost:3001");
});