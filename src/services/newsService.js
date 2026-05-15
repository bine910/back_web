const News = require('../models/News');

const findAll = () => News.find().populate('userId', 'userName role').sort({ createdAt: -1 });

const findById = (id) => News.findById(id).populate('userId', 'userName role');

const create = (data) => News.create(data);

const update = (id, data) => News.findByIdAndUpdate(id, data, { new: true });

const remove = (id) => News.findByIdAndDelete(id);

module.exports = { findAll, findById, create, update, remove };
