require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../model/userSchema");

const createAdmin = async () => {
  try {
    await connectDB();

    const {
      ADMIN_NAME,
      ADMIN_EMAIL,
      ADMIN_PASSWORD,
      ADMIN_AGE
    } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_AGE) {
      throw new Error("Admin environment variables are missing");
    }

    const existingAdmin = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase()
    });

    if (existingAdmin) {
      console.log("Admin account already exists");
      process.exit(0);
    }

    const admin = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      age: Number(ADMIN_AGE),
      role: "ADMIN"
    });

    console.log("Admin created successfully");
    console.log("Admin email:", admin.email);

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();