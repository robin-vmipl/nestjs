const ApiResponse = require("../utils/ApiResponse");
const otpService = require("../services/otp.service");

const sendOTP = async (req, res, next) => {
  try {
    const { email } = req.body;

    await otpService.sendOtp(email);

    return ApiResponse.success(res, "OTP sent successfully");
  } catch (err) {
    next(err);
  }
};

const verifyOTP = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    await otpService.verifyOtp(email, otp);

    return ApiResponse.success(res, "OTP verified successfully");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
};
