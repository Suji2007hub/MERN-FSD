const User = require("../model/userSchema");

const findUserByEmail = async (email) => {
  return await User.findOne({
    email: email.toLowerCase().trim()
  }).select("+password");
};

const findUserById = async (userId) => {
  return await User.findById(userId).select("-password");
};

const createUser = async (userData) => {
  return await User.create(userData);
};


const emailExists = async (email) => {
  return await User.exists({
    email: email.toLowerCase().trim()
  });
};

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  emailExists
};