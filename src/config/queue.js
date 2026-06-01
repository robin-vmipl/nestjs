const { Queue, QueueEvents } = require("bullmq");

const connection = {
  host: process.env.REDIS_HOST || "localhost",
  port: process.env.REDIS_PORT || 6380,
  password: process.env.REDIS_PASSWORD || "",
};

const emailQueue = new Queue("emailQueue", {
  connection,
});

const emailQueueEvents = new QueueEvents("emailQueue", {
  connection,
});

module.exports = {
  emailQueue,
  emailQueueEvents,
  connection,
};
