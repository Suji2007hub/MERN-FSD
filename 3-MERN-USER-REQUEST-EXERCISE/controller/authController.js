const generateToken = require("../utils/generateToken");
const { cookieOptions } = require("../utils/cookieOptions");
const httpError = require("../utils/httpError");
const { registerUser, findUserForLogin } = require("../service/authServices");

const publicUser = (user) => {
  const result = user.toObject();
  delete result.password;
  return result;
};

const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body || {});
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      throw httpError(400, "Email and password are required");
    }

    const user = await findUserForLogin(email.trim().toLowerCase());
    if (!user) {
      throw httpError(404, "User not found with this email");
    }
    if (!(await user.comparePassword(password))) {
      throw httpError(401, "Incorrect password");
    }

    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions());
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  const options = cookieOptions();
  delete options.maxAge;
  res.clearCookie("token", options);
  res.status(200).json({ success: true, message: "Logged out successfully" });
};

const me = (req, res) => {
  res.status(200).json({ success: true, data: publicUser(req.user) });
};

module.exports = { register, login, logout, me };
