require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const ContactMessage = require("./models/ContactMessage");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// Test route
app.get("/", (req, res) => {
  res.send("Backend with MongoDB is running ✅");
});

// Contact route – saves to MongoDB
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, error: "All fields are required" });
    }

    const saved = await ContactMessage.create({ name, email, message });

    console.log("✅ Saved contact message:", saved._id);

    return res
      .status(200)
      .json({ success: true, message: "Message saved to MongoDB" });
  } catch (error) {
    console.error("❌ Error saving contact message:", error);
    return res
      .status(500)
      .json({ success: false, error: "Failed to save message" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
