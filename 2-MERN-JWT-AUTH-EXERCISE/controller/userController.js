const mongoose = require("mongoose");
const httpError = require("../utils/httpError");
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../service/userServices");

const editableFields = new Set(["name", "email", "password", "age", "role"]);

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

const patchUser = async (req, res, next) => {
  try {
    const body = req.body || {};
    if (req.user.role !== "ADMIN" && Object.prototype.hasOwnProperty.call(body, "role")) {
      throw httpError(403, "Only ADMIN can change a role");
    }

    const fields = Object.fromEntries(
      Object.entries(body).filter(([key]) => editableFields.has(key))
    );
    if (Object.keys(fields).length === 0) {
      throw httpError(400, "No fields provided to update");
    }
    validateId(req.params.id);

    const user = await updateUser(req.params.id, fields);
    if (!user) {
      throw httpError(404, "User not found");
    }
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const removeUser = async (req, res, next) => {
  try {
    validateId(req.params.id);
    const user = await deleteUser(req.params.id);
    if (!user) {
      throw httpError(404, "User not found");
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUser, patchUser, removeUser };
