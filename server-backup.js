require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "app")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/health", (req, res) => {
  res.json({
    name: "Maharani AI",
    status: "running",
    apiKeyConfigured: !!client
  });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    if (!client) {
      return res.status(503).json({ error: "API key missing" });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "তুমি মহারানী AI। বাংলা ও ইংরেজি দুই ভাষাতেই বন্ধুত্বপূর্ণভাবে উত্তর দেবে।",
      input: message
    });

    res.json({ reply: response.output_text });

  } catch (error) {
    console.error("AI ERROR:", error.message);
    res.status(500).json({ error: "AI service unavailable" });
  }
});

app.listen(3000, "127.0.0.1", () => {
  console.log("👑 Maharani AI running on port 3000");
});
