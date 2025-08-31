import express from "express";
import { db } from "../firebaseAdmin.js";

const router = express.Router();

// Add a post
router.post("/add", async (req, res) => {
  try {
    const { title, description } = req.body;
    const docRef = await db.collection("posts").add({
      title,
      description,
      createdAt: new Date(),
    });
    res.json({ message: "Post added", id: docRef.id });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Get all posts
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("posts").get();
    const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(posts);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

export default router;
