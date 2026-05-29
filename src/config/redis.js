const { createClient } = require("redis");

const redisClient = createClient({
  socket: {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT) || 6380,
  },

  password: process.env.REDIS_PASSWORD || "",
});

// SUCCESS CONNECTION
redisClient.on("connect", () => {
  console.log("Connected to Redis");
});

// ERROR HANDLING
redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

// CONNECT FUNCTION
const connectRedis = async () => {
  try {
    // PREVENT DUPLICATE CONNECTIONS
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
  } catch (error) {
    console.error("Failed to connect Redis:", error);

    process.exit(1);
  }
};

module.exports = {
  redisClient,
  connectRedis,
};
