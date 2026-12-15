const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const httpError = require("../utils/httpError");

const protect = async (req, res, next) => {
  const token = req.cookies && req.cookies.token;
  if (!token) {
    return next(httpError(401, "Not authorized, please login"));
  }

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is required");
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      throw httpError(401, "User no longer exists");
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.status) {
      return next(error);
    }
    if (error.name === "TokenExpiredError") {
      return next(httpError(401, "Token expired, please login again"));
    }
    if (error.name === "JsonWebTokenError" || error.name === "NotBeforeError") {
      return next(httpError(401, "Invalid token"));
    }
    return next(error);
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(httpError(403, "Access denied: ADMIN role required"));
  }
  return next();
};

const ownProfileOrAdmin = (req, res, next) => {
  if (
    req.user &&
    (req.user.role === "ADMIN" || req.user._id.toString() === req.params.id)
  ) {
    return next();
  }
  return next(
    httpError(403, "Access denied: you can only access your own profile")
  );
};

module.exports = { protect, authorizeRoles, ownProfileOrAdmin };
