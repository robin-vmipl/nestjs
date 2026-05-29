const ApiResponse = require("../utils/ApiResponse");

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return ApiResponse.error(res, "Unauthorized", 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return ApiResponse.error(res, "Forbidden: Access denied", 403);
    }

    next();
  };
};

module.exports = authorizeRoles;
