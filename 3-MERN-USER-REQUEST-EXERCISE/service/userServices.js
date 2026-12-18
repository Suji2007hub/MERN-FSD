const User = require("../model/userSchema");
const Request = require("../model/requestSchema");


const getAllUsers = async () => {
  return await User.find().select("-password");
};


const getUserById = async (userId) => {
  return await User.findById(userId).select("-password");
};


const getUserRequests = async (userId) => {
  return await Request.find({ user: userId })
    .populate("user", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });
};


const deleteUser = async (userId) => {
  const deletedRequests = await Request.deleteMany({
    user: userId
  });

  const deletedUser = await User.findByIdAndDelete(userId);

  return {
    deletedUser,
    deletedRequests: deletedRequests.deletedCount
  };
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserRequests,
  deleteUser
};