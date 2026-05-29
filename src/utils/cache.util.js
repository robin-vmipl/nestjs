const { redisClient } = require("../config/redis");

const clearUserCache = async () => {
  try {
    const keys = await redisClient.keys("users:*");

    if (keys.length > 0) {
      await redisClient.del(keys);
      console.log("Cleared user cache in Redis");
    }
  } catch (error) {
    console.error("Error clearing user cache in Redis:", error);
  }
};

module.exports = {
  clearUserCache,
};
