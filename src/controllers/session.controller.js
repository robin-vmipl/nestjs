const ApiResponse = require("../utils/ApiResponse");

const login = async (req, res, next) => {
  try {
    const { email } = req.body;

    // STORE USER IN SESSION
    req.session.user = {
      email,
    };

    return ApiResponse.success(res, "Session login successful", {
      sessionId: req.sessionID,
      user: req.session.user,
    });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    if (!req.session.user) {
      return ApiResponse.error(res, "Unauthorized", 401);
    }

    return ApiResponse.success(res, "Session user fetched", {
      session: req.session.user,
    });
  } catch (err) {
    next(err);
  }
};

const logout = async (req, res, next) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }

      res.clearCookie("connect.sid");

      return ApiResponse.success(res, "Session logout successful");
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  login,
  getMe,
  logout,
};
