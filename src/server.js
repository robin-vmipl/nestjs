require("dotenv").config();

const { connectRedis } = require("./config/redis");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // CONNECT REDIS FIRST
    await connectRedis();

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
