const jwt = require('jsonwebtoken');
const User = require('../models/User');

const findAll = () => User.find().select('-password');

const findById = (id) => User.findById(id).select('-password');

const findByUserName = (userName) => User.findOne({ userName });

const create = ({ userName, password, role }) => User.create({ userName, password, role });

const login = async (userName, password) => {
  const user = await User.findOne({ userName, password });
  if (!user) return null;

  const token = jwt.sign(
    { id: user._id, userName: user.userName, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  return { token, user: { _id: user._id, userName: user.userName, role: user.role } };
};

const update = (id, data) => User.findByIdAndUpdate(id, data, { new: true }).select('-password');

const remove = (id) => User.findByIdAndDelete(id);

module.exports = { findAll, findById, findByUserName, create, login, update, remove };
