require("dotenv").config();

const { connectRedis } = require("./config/redis");
const { connectPubSub } = require("./config/pubsub");
const initializeSubscribers = require("./subscribers/user.subscriber");
require("./workers/email.worker");
const { initializeQueueEvents } = require("./events/queue.events");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // CONNECT REDIS FIRST
    await connectRedis();

    // await connectPubSub(); //commented out for now as we are not using pub/sub in this project, but can be used in future for real-time features

    // await initializeSubscribers(); // commented out for now as we are not using pub/sub in this project, but can be used in future for real-time features

    await initializeQueueEvents();

    // IMPORT APP AFTER REDIS CONNECTION
    const app = require("./app");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);

    process.exit(1);
  }
};

startServer();
