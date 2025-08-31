import express from "express";
import cors from "cors";
import postsRouter from "./routes/posts.js"; // adjust path if needed

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mount your posts router
app.use("/api/posts", postsRouter);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 CampusHub backend is running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
