const ApiResponse = require("../utils/ApiResponse");

const ownerOrAdmin = (req, res, next) => {
  const loggedInUser = req.user; // from JWT
  const targetUserId = parseInt(req.params.id);

  if (loggedInUser.role === "admin") {
    return next();
  }

  if (loggedInUser.id === targetUserId) {
    return next();
  }

  return ApiResponse.error(res, "Forbidden: Access denied", 403);
};

module.exports = ownerOrAdmin;
