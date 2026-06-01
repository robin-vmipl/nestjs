const { createClient } = require("redis");

const publisher = createClient({
  socket: {
    host: process.env.REDIS_HOST || "localhost",
    port: process.env.REDIS_PORT || 6380,
  },
  password: process.env.REDIS_PASSWORD || "",
});

const subscriber = publisher.duplicate();

publisher.on("error", (err) => {
  console.error("Redis Publisher Error:", err);
});

subscriber.on("error", (err) => {
  console.error("Redis Subscriber Error:", err);
});

const connectPubSub = async () => {
  await publisher.connect();
  await subscriber.connect();
  console.log("Connected to Redis Pub/Sub");
};

module.exports = {
  publisher,
  subscriber,
  connectPubSub,
};
