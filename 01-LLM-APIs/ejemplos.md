import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

async function run() {
  try {
    const response = await client.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        { role: "user", content: "Explicame qué es un LLM en 2 líneas" }
      ],
      temperature: 0.7,
    });

    console.log("\nRespuesta del modelo:\n");
    console.log(response.choices[0].message.content);

  } catch (error) {
    console.error("Error llamando al modelo:", error);
  }
}

run();