const mongoose = require("mongoose");

const {
  getAllUsers,
  getUserById,
  getUserRequests,
  deleteUser
} = require("../service/userServices");


const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};


const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user id"
      });
    }

    const user = await getUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};


const getRequestsOfUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user id"
      });
    }

    const user = await getUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const requests = await getUserRequests(id);

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};


const removeUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user id"
      });
    }

    const user = await getUserById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (user.role === "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "ADMIN account cannot be deleted"
      });
    }

    const result = await deleteUser(id);

    res.status(200).json({
      success: true,
      message: "User and their requests deleted successfully",
      deletedRequests: result.deletedRequests
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUser,
  getRequestsOfUser,
  removeUser
};