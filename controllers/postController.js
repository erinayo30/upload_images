const router = require("express").Router();
const Post = require("./../models/post");
const authMiddleware = require("./../middleware/middleware");

router.post("/new-post", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = new Post({ title, content, user: req.userId });
    const savedPost = await newPost.save();
    res.status(201).send({
      message: "Chat created successfully",
      success: true,
      data: savedPost,
    });
    //   update post
  } catch (error) {
    res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});
router.get("/all-post", authMiddleware, async (req, res) => {
  try {
    const allPost = await Post.find({ user: { $in: req.userId } }).sort({
      createdAt: -1,
    });
    res.status(200).send({
      message: "Post Fetched successfully",
      success: true,
      data: allPost,
    });
  } catch (error) {
    res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

// get a post
router.get("/post", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findOne(req.query.id);
    res.status(200).send({
      message: "Post Fetched successfully",
      success: true,
      data: post,
    });
  } catch (error) {
    res.status(400).send({
      message: error.message,
      success: false,
    });
  }
});

module.exports = router;
