const ApiResponse = require("../utils/ApiResponse");
const authService = require("../services/auth.service");
const jwt = require("jsonwebtoken");
const { redisClient } = require("../config/redis");

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const user = await authService.registerUser(name, email, password);
    return ApiResponse.created(res, "User registered successfully", user);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const result = await authService.loginUser(email, password);

    return ApiResponse.success(res, "Login successful", result);
  } catch (err) {
    next(err);
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    const tokens = await authService.refreshAccessToken(refreshToken);

    return ApiResponse.success(res, "Token refreshed successfully", tokens);
  } catch (err) {
    next(err);
  }
};

const logout = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // CURRENT ACCESS TOKEN
    const token = req.token;

    // DECODE TOKEN
    const decoded = jwt.decode(token);

    // REMAINING EXPIRY TIME
    const expiresIn = decoded.exp - Math.floor(Date.now() / 1000);

    // STORE TOKEN IN REDIS BLACKLIST
    await redisClient.setEx(`blacklist:${token}`, expiresIn, "true");

    // REMOVE REFRESH TOKEN FROM DB
    await authService.logoutUser(userId);

    return ApiResponse.success(res, "Logout successful");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  refreshToken,
  logout,
};
