const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "app")));

app.get("/health", (req, res) => {
  res.json({
    name: "Maharani AI",
    status: "running",
    mode: "offline"
  });
});

function offlineReply(message) {
  const q = message.toLowerCase();

  if (q.includes("তোমার নাম") || q.includes("তুমি কে")) {
    return "আমার নাম মহারানী AI। আমি তোমার ব্যক্তিগত সহকারী।";
  }

  if (q.includes("হ্যালো") || q.includes("নমস্কার") || q.includes("হাই")) {
    return "নমস্কার! আমি মহারানী AI। তোমাকে কীভাবে সাহায্য করতে পারি?";
  }

  if (q.includes("কেমন আছ")) {
    return "আমি ভালো আছি। তোমাকে সাহায্য করার জন্য প্রস্তুত!";
  }

  if (q.includes("সময়") || q.includes("কটা বাজে")) {
    return "এখন সময় " + new Date().toLocaleTimeString("bn-IN");
  }

  if (q.includes("তারিখ") || q.includes("আজ কত তারিখ")) {
    return "আজ " + new Date().toLocaleDateString("bn-IN");
  }

  if (q.includes("সাহায্য")) {
    return "আমি এখন অফলাইন মোডে কাজ করছি। তুমি আমাকে নাম, সময়, তারিখ এবং সাধারণ শুভেচ্ছা সম্পর্কে প্রশ্ন করতে পারো।";
  }

  return "আমি এখন Offline Mode-এ আছি। এই প্রশ্নের উত্তর দেওয়ার জন্য ইন্টারনেটভিত্তিক AI পরিষেবা প্রয়োজন।";
}

app.post("/chat", (req, res) => {
  const message = req.body?.message;

  if (!message) {
    return res.status(400).json({ error: "Message required" });
  }

  res.json({ reply: offlineReply(message) });
});

app.listen(3000, "127.0.0.1", () => {
  console.log("👑 Maharani AI Offline running on port 3000");
});
