const mongoose = require("mongoose");
const httpError = require("../utils/httpError");
const {
  getAllUsers,
  getUserById,
  getRequestsForUser,
  deleteUserAndRequests,
} = require("../service/userServices");

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, "Invalid user id");
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await getUserById(req.params.id);
    if (!user) {
      throw httpError(404, "User not found");
    }
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const getUserRequests = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await getUserById(req.params.id);
    if (!user) {
      throw httpError(404, "User not found");
    }
    const requests = await getRequestsForUser(user._id);
    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const removeUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const result = await deleteUserAndRequests(req.params.id);
    if (!result) {
      throw httpError(404, "User not found");
    }
    if (result.admin) {
      throw httpError(403, "ADMIN account cannot be deleted");
    }
    res.status(200).json({
      success: true,
      message: "User and their requests deleted successfully",
      deletedRequests: result.deletedRequests,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUser, getUserRequests, removeUser };
