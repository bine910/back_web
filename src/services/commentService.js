const Comment = require('../models/Comment');

const findByPostId = (postId) =>
  Comment.find({ postId }).populate('userId', 'userName role');

const findById = (id) =>
  Comment.findById(id).populate('userId', 'userName role').populate('postId', 'title slug');

const create = (data) => Comment.create(data);

const update = (id, data) => Comment.findByIdAndUpdate(id, data, { new: true });

const remove = (id) => Comment.findByIdAndDelete(id);

module.exports = { findByPostId, findById, create, update, remove };
