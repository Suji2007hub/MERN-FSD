const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getAllUsers = () => User.find();

const getUserById = (id) => User.findById(id);

const getRequestsForUser = (userId) =>
  Request.find({ user: userId })
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

const deleteUserAndRequests = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    return null;
  }
  if (user.role === "ADMIN") {
    return { admin: true };
  }

  const deletedRequests = await Request.deleteMany({ user: id });
  await User.deleteOne({ _id: id });
  return { deletedRequests: deletedRequests.deletedCount };
};

module.exports = {
  getAllUsers,
  getUserById,
  getRequestsForUser,
  deleteUserAndRequests,
};
