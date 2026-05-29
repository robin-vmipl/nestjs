const jwt = require("jsonwebtoken");

const ApiResponse = require("../utils/ApiResponse");
const { redisClient } = require("../config/redis");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return ApiResponse.error(res, "Unauthorized", 401);
    }

    const token = authHeader.split(" ")[1];

    // CHECK BLACKLIST
    const blacklisted = await redisClient.get(`blacklist:${token}`);

    if (blacklisted) {
      return ApiResponse.error(res, "Token is blacklisted", 401);
    }

    // VERIFY JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    req.token = token;

    next();
  } catch (error) {
    console.log(error);

    return ApiResponse.error(res, "Invalid or expired token", 401);
  }
};

module.exports = authMiddleware;
