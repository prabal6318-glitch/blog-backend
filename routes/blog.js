const express = require("express");
const router = express.Router();

// Import controllers
const { createComment } = require("../controllers/commentController");
const { createPost, getAllPosts, deletePost } = require("../controllers/postController");
const { likePost, unlikePost } = require("../controllers/likeController");

const { auth, isAdmin } = require("../middleware/auth");

// Define API routes
router.post("/comments/create", auth, createComment);
router.post("/posts/create", auth, isAdmin, createPost);
router.get("/posts", getAllPosts);
router.delete("/posts/:id", auth, isAdmin, deletePost);
router.post("/likes/like", auth, likePost);
router.post("/likes/unlike", auth, unlikePost);

// Export router
module.exports = router;

