require("dotenv").config();
const mongoose = require("mongoose");

const Audit = require("./models/Audit");

const express = require("express");
const cors = require("cors");

const app = express();
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Credex API Running");
});

app.post("/audit", async (req, res) => {
  const { chatgpt, claude, cursor, gemini, teamSize, useCase } = req.body;

  const total =
    Number(chatgpt) +
    Number(claude) +
    Number(cursor) +
    Number(gemini);

  let recommendations = [];

  if (Number(chatgpt) > 3000) {
  recommendations.push(
    "ChatGPT spending is high. Consider reviewing unused subscriptions."
  );
}

if (Number(claude) > 2500) {
  recommendations.push(
    "Claude usage appears expensive for your current AI stack."
  );
}

if (Number(cursor) > 2000) {
  recommendations.push(
    "Cursor Pro may be sufficient instead of higher-tier plans."
  );
}

if (Number(chatgpt) > 0 && Number(claude) > 0) {
  recommendations.push(
    "Using both ChatGPT and Claude may create overlapping costs."
  );
}

if (recommendations.length === 0) {
  recommendations.push(
    "Your AI spending appears optimized."
  );
}

 if (Number(teamSize) > 10 && Number(chatgpt) < 1000) {
  recommendations.push(
    "Large teams may benefit from ChatGPT Team plans for collaboration."
  );
}

if (useCase === "coding" && Number(cursor) === 0) {
  recommendations.push(
    "Cursor could improve developer productivity for coding workflows."
  );
}

if (useCase === "research" && Number(claude) === 0) {
  recommendations.push(
    "Claude performs strongly for long-form research and summarization."
  );
}

const savings = total > 5000 ? 1500 : total > 2000 ? 500 : 0;

const recommendation = recommendations.join(" ");

await Audit.create({
  chatgpt,
  claude,
  cursor,
  gemini,
  total,
  savings,
  recommendation,
});

  res.json({
    total,
    recommendations,
    savings: total > 5000 ? 1500 : total > 2000 ? 500 : 0,
  });
});

app.get("/audits", async (req, res) => {
  try {
    const audits = await Audit.find().sort({ createdAt: -1 });

    res.json(audits);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch audits",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});