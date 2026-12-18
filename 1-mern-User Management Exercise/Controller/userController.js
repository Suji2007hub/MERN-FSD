const mongoose = require("mongoose");
const {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService
} = require("../Service/Userservice");

const addUser = async (req, res, next) => {
  try {
    const user = await userServices.createUserService(req.body);
    res.status(201).json({ success: true, message: "User created successfully", data: user });
  } catch (error) { next(error); }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userServices.getAllUsersService();
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) { next(error); }
};

const getAUser = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid user id" });
    const user = await userServices.getUserByIdService(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, data: user });
  } catch (error) { next(error); }
};

const updateUser = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid user id" });
    if (!req.body || Object.keys(req.body).length === 0) return res.status(400).json({ success: false, message: "No fields provided to update" });
    const allowed = ["name", "email", "password", "age", "role"];
    const unknown = Object.keys(req.body).filter(k => !allowed.includes(k));
    if (unknown.length) return res.status(400).json({ success: false, message: `Cannot update ${unknown[0]}` });
    const user = await userServices.updateUserService(req.params.id, req.body);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, message: "User updated successfully", data: user });
  } catch (error) { next(error); }
};

const deleteUser = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid user id" });
    const user = await userServices.deleteUserService(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) { next(error); }
};

module.exports = { addUser, getAllUsers, getAUser, updateUser, deleteUser };