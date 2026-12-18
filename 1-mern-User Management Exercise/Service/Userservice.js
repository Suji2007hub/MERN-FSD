const User = require("../models/userSchema");
const createUserService = async data => { const user = new User(data); await user.save(); return user; };
const getAllUsersService = async () => User.find().select("-password");
const getUserByIdService = async id => User.findById(id).select("-password");
const updateUserService = async (id, data) => { const user = await User.findById(id); if (!user) return null; Object.assign(user, data); await user.save(); return user; };
const deleteUserService = async id => User.findByIdAndDelete(id);
module.exports = { createUserService, getAllUsersService, getUserByIdService, updateUserService, deleteUserService };