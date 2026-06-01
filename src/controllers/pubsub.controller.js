const ApiResponse = require("../utils/ApiResponse");

const { publisher } = require("../config/pubsub");

const publishMessage = async (req, res, next) => {
  try {
    const { event, data } = req.body;

    await publisher.publish(
      "user-events",
      JSON.stringify({ event, data, time: new Date() }),
    );

    return ApiResponse.success(res, "Message published");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  publishMessage,
};
