const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
  const user = new User({ name, email, password, age, role: "USER" });
  return user.save();
};

const findUserForLogin = async (email) =>
  User.findOne({ email }).select("+password");

module.exports = { registerUser, findUserForLogin };
