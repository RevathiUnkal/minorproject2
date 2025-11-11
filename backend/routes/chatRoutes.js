import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const router = express.Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/", async (req, res) => {
  const { messages } = req.body;

  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages must be an array" });
  }

  try {
    const systemMessage = { role: "system", content: "You are a helpful medical assistant. Provide accurate, empathetic, and informative responses to health-related questions. Always advise consulting a healthcare professional for personalized medical advice." };
    const fullMessages = [systemMessage, ...messages];

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // Updated to current Groq model
      messages: fullMessages,
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("Groq error:", err);
    console.error("Groq error message:", err.message);
    console.error("Groq error stack:", err.stack);
    if (err.code === 'insufficient_quota') {
      res.status(500).json({ error: "Groq API quota exceeded. Please check your Groq account or use a different API key." });
    } else {
      res.status(500).json({ error: "Failed to get response from AI" });
    }
  }
});

export default router;
