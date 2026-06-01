const { subscriber } = require("../config/pubsub");

const initializeSubscribers = async () => {
  await subscriber.subscribe("user-events", (message) => {
    console.log("Received message:");

    console.log(JSON.parse(message));
  });
};

module.exports = initializeSubscribers;
