const multer = require("multer");
const ApiResponse = require("../utils/ApiResponse");

const errorMiddleware = (err, req, res, next) => {
  console.error("ERROR:", err);

  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return ApiResponse.error(res, "File size exceeds 2MB limit", 400);
    }
  }

  if (err.code === "ER_DUP_ENTRY" || err.errno === 1062) {
    return ApiResponse.error(res, "Email already exists", 409);
  }

  return ApiResponse.error(
    res,
    err.message || "Internal Server Error",
    err.statusCode || 500,
  );
};

module.exports = errorMiddleware;
