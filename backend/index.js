import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes.js";
import OpenAI from "openai";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ✅ Root route (FIX for Cannot GET /)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// API routes
app.use("/api", routes);

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

// Chatbot route
app.post("/chat", (req, res) => {
  const { message } = req.body;

  let reply =
    "I am a Full Stack Developer skilled in React, Next.js, Node.js, and MySQL.";

  if (message.toLowerCase().includes("project")) {
    reply =
      "I have built a Keeper App using React with full CRUD functionality and a Trip Registration Portal using PHP and MySQL with authentication.";
  } else if (message.toLowerCase().includes("skill")) {
    reply =
      "My skills include React, Next.js, JavaScript, Node.js, Express, MySQL, and Git.";
  } else if (message.toLowerCase().includes("experience")) {
    reply =
      "I am a fresher with hands-on experience building full-stack projects and learning industry best practices.";
  }

  res.json({ reply });
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
