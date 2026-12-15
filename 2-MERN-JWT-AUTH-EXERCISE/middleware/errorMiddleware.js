const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let status = err.status || 500;
  let message = err.message || "Internal server error";
  let errors;

  if (err.name === "ValidationError") {
    status = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map((validationError) => validationError.message);
  } else if (err.code === 11000) {
    status = 409;
    message = "Email already exists";
  } else if (err.name === "CastError") {
    status = 400;
    if (err.path === "_id") {
      message = "Invalid user id";
    } else {
      message = "Validation failed";
      errors = [err.message];
    }
  } else if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Token expired, please login again";
  } else if (
    err.name === "JsonWebTokenError" ||
    err.name === "NotBeforeError"
  ) {
    status = 401;
    message = "Invalid token";
  } else if (!err.status) {
    status = 500;
    message = "Internal server error";
  }

  const response = { success: false, message };
  if (errors) {
    response.errors = errors;
  }
  return res.status(status).json(response);
};

module.exports = errorMiddleware;
