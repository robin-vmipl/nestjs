const { redisClient } = require("../config/redis");
const { generateOTP } = require("../utils/otp");

const sendOtp = async (email) => {
  //Generate 6 digit OTP
  const otp = generateOTP();

  // Store OTP in Redis with email as key
  await redisClient.setEx(`otp:${email}`, 300, otp); // OTP expires in 5 minutes

  console.log(`OTP for ${email}: ${otp}`);

  return true;
};

const verifyOtp = async (email, otp) => {
  const storedOtp = await redisClient.get(`otp:${email}`);

  if (!storedOtp) {
    const err = new Error("OTP expired or not found");
    err.statusCode = 400;
    throw err;
  }

  if (storedOtp !== otp) {
    const err = new Error("Invalid OTP");
    err.statusCode = 400;
    throw err;
  }

  // Remove the OTP from Redis after successful verification
  await redisClient.del(`otp:${email}`);
};

module.exports = {
  sendOtp,
  verifyOtp,
};
