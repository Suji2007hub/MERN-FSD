require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoute");
const userRoutes = require("./routes/userRoute");
const requestRoutes = require("./routes/requestRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required; add it to your .env file");
  }
  if (!process.env.JWT_EXPIRES_IN) {
    throw new Error("JWT_EXPIRES_IN is required; add it to your .env file");
  }

  await connectDB();

  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  app.get("/health", (req, res) => {
    res.status(200).json({ status: "OK", message: "Server is running" });
  });
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/requests", requestRoutes);

  app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
  });
  app.use(errorMiddleware);

  const port = Number(process.env.PORT) || 5000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error(`Server failed to start: ${error.message}`);
  process.exitCode = 1;
});
