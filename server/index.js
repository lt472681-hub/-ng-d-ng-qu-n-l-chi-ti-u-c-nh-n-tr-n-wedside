require("dotenv").config();
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const KEY = process.env.GOOGLE_API_KEY;

if (!KEY) {
  console.warn(
    "No GOOGLE_API_KEY set. Copy server/.env.example -> server/.env and set GOOGLE_API_KEY"
  );
}

app.post("/api/ai", async (req, res) => {
  try {
    const prompt = req.body.prompt || "";
    const expenses = req.body.expenses || [];
    const fullPrompt = `Bạn là trợ lý AI thân thiện. Dữ liệu chi tiêu:\n${expenses
      .slice(0, 50)
      .map((e) => `- ${e.title} | ${e.category || "-"}: ${e.amount}`)
      .join("\n")}\n\nYêu cầu: ${prompt}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: fullPrompt }] }] }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => null);
      return res
        .status(response.status)
        .send({ error: text || "remote error" });
    }

    const data = await response.json();
    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ error: String(err) });
  }
});

app.listen(PORT, () =>
  console.log(`Proxy server running on http://localhost:${PORT}`)
);
