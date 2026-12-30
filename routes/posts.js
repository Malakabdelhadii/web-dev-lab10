const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

// Router-level middleware: finds the post for any route with :id
const findPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).send("Post not found");
    req.post = post;
    next();
  } catch {
    res.status(400).send("Invalid post id");
  }
};

// CREATE a post
router.post("/", async (req, res) => {
  const post = await Post.create({
    title: req.body.title,
    content: req.body.content
  });
  res.status(201).json(post);
});

// READ all posts (newest first)
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// READ one post
router.get("/:id", findPost, (req, res) => {
  res.json(req.post);
});

// UPDATE a post
router.put("/:id", findPost, async (req, res) => {
  await Post.updateOne(
    { _id: req.params.id },
    { title: req.body.title || req.post.title, content: req.body.content || req.post.content }
  );
  res.json(await Post.findById(req.params.id));
});

// DELETE a post
router.delete("/:id", findPost, async (req, res) => {
  await Post.deleteOne({ _id: req.params.id });
  res.send("Post deleted");
});

// READ comments of a post
router.get("/:id/comments", findPost, (req, res) => {
  res.json(req.post.comments);
});

// CREATE a comment
router.post("/:id/comments", findPost, async (req, res) => {
  req.post.comments.push({ comment: req.body.comment });
  await req.post.save();
  res.status(201).json(req.post.comments.at(-1));
});

module.exports = router;