const Blog = require('../models/Blog');

const slugify = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

exports.getAll = async (req, res) => {
  try {
    const { category, published } = req.query;
    const filter = {};
    if (category) filter.category = category;
    // Public API only shows published posts
    if (!req.isAdmin) filter.published = true;
    else if (published !== undefined) filter.published = published === 'true';
    const posts = await Blog.find(filter).sort({ createdAt: -1 }).select('-content');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
};

exports.getOne = async (req, res) => {
  try {
    const post = await Blog.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (!post.published && !req.isAdmin) return res.status(404).json({ error: 'Post not found' });
    post.views += 1;
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

exports.create = async (req, res) => {
  try {
    const data = { ...req.body, slug: slugify(req.body.title) };
    const existing = await Blog.findOne({ slug: data.slug });
    if (existing) data.slug = `${data.slug}-${Date.now()}`;
    const post = new Blog(data);
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const post = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete post' });
  }
};
