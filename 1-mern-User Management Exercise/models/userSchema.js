const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true, validate: { validator: v => !!v, message: "Name is required" } },
  email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"] },
  password: { type: String, required: [true, "Password is required"], minlength: [8, "Password must be at least 8 characters"], match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/, "Password must contain an uppercase letter, a lowercase letter and a special character"], select: false },
  age: { type: Number, required: [true, "Age is required"], min: [18, "Age must be 18 or above"] },
  role: { type: String, enum: { values: ["USER", "ADMIN"], message: "Role must be USER or ADMIN" }, default: "USER" }
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, await bcrypt.genSalt(10));
});
userSchema.methods.toJSON = function () { const obj = this.toObject(); delete obj.password; return obj; };
module.exports = mongoose.model("User", userSchema);