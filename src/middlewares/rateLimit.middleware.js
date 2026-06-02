const rateLimit = require("express-rate-limit");
const { RedisStore } = require("rate-limit-redis");

const { redisClient } = require("../config/redis");

// REUSABLE LIMITER CREATOR
const createLimiter = ({ windowMs, max, message }) => {
  return rateLimit({
    store: new RedisStore({
      sendCommand: (...args) => redisClient.sendCommand(args),
    }),

    windowMs,
    max,

    standardHeaders: true,
    legacyHeaders: false,

    message,
  });
};

// GLOBAL API LIMITER
const globalLimiter = createLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,

  message: {
    success: false,
    message: "Too many requests, please try again later.",
    data: null,
  },
});

// LOGIN LIMITER
const loginLimiter = createLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,

  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
    data: null,
  },
});

// REFRESH TOKEN LIMITER
const refreshLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,

  message: {
    success: false,
    message: "Too many refresh attempts. Please try again later.",
    data: null,
  },
});

// REGISTER LIMITER
const registerLimiter = createLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,

  message: {
    success: false,
    message: "Too many accounts created from this IP.",
    data: null,
  },
});

module.exports = {
  globalLimiter,
  loginLimiter,
  refreshLimiter,
  registerLimiter,
};
