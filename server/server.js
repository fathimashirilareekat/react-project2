import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import * as dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/", async (req, res) => {
  try {
    const prompt = req.body.prompt;

    const response = await fetch("http://localhost:1234/api/v0/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // If LM Studio requires a token, add:
        // Authorization: `Bearer ${process.env.LM_API_TOKEN}`
      },
      body: JSON.stringify({
        model: "mistralai/mistral-7b-instruct-v0.3", // ✅ use the model ID from /models
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: -1,
        stream: false
      }),
    });

    const data = await response.json();

    // Log the full LM Studio response for debugging
    console.log("LM Studio response:", JSON.stringify(data, null, 2));

    // Handle errors gracefully
    if (data.error) {
      return res.status(500).send({ error: data.error.message });
    }

    // Send back the AI reply or a fallback message
    res.status(200).send({
      res: data.choices?.[0]?.message?.content || "No response from model",
    });
  } catch (error) {
    console.error("Backend error:", error);
    res.status(500).send({ error: error.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));






