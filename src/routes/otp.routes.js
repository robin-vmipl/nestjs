const express = require("express");
const { body } = require("express-validator");

const otpController = require("../controllers/otp.controller");
const validateRequest = require("../middlewares/validate.middleware");

const router = express.Router();

router.post(
  "/send",
  [body("email").isEmail().withMessage("Valid email is required")],
  validateRequest,
  otpController.sendOTP,
);

router.post(
  "/verify",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("otp").notEmpty().withMessage("OTP is required"),
  ],
  validateRequest,
  otpController.verifyOTP,
);

module.exports = router;
