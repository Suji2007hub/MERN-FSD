const notFound = (req, res, next) => { const error = new Error("Route not found"); error.statusCode = 404; next(error); };
const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || 500, message = err.message || "Internal server error", errors;
  if (err.name === "ValidationError") { status = 400; message = "Validation failed"; errors = Object.values(err.errors).map(e => e.message); }
  else if (err.code === 11000) { status = 409; message = "Email already exists"; }
  else if (err.name === "CastError") { status = 400; message = "Invalid user id"; }
  const body = { success: false, message }; if (errors) body.errors = errors;
  res.status(status).json(body);
};
module.exports = { notFound, errorHandler };