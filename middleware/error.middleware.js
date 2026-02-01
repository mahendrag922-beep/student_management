const AppError = require("../utils/appError");

module.exports = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // 🔥 MySQL duplicate entry
  if (err.code === "ER_DUP_ENTRY") {
    error = new AppError("Email already exists", 409);
  }

  res.status(error.statusCode || 500).json({
    status: error.status || "error",
    message: error.message || "Something went wrong",
  });
};
