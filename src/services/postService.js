const Post = require('../models/Post');

const findAll = () => Post.find().populate('userId', 'userName role');

const findById = (id) => Post.findById(id).populate('userId', 'userName role');

const findBySlug = (slug) => Post.findOne({ slug }).populate('userId', 'userName role');

const create = (data) => {
  const slug = `${data.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  return Post.create({ ...data, slug });
};

const update = (id, data) => Post.findByIdAndUpdate(id, data, { new: true });

const remove = (id) => Post.findByIdAndDelete(id);

module.exports = { findAll, findById, findBySlug, create, update, remove };
