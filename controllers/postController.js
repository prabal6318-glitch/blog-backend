const Post = require('../models/postModel');

exports.createPost = async (req, res) => {
  try {
    const { title, body } = req.body;
    const userId = req.user.id;
    const post = await Post.create({ title, body, user: userId });
    res.json({
      success: true,
      post
    })
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      data: 'internal server error',
      message: err.message
    });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Failed to delete post'
    });
  }
};
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('comments').populate('likes').populate('user', 'name email role').exec();
    res.json({
      success: true,
      posts
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      data: 'internal server error',
      message: err.message
    });
  }
};