const { emailQueueEvents } = require("../config/queue");

const initializeQueueEvents = async () => {
  await emailQueueEvents.waitUntilReady();

  console.log("Queue events initialized and ready to listen for events.");

  emailQueueEvents.on("waiting", ({ jobId }) => {
    console.log(`Job ${jobId} is waiting`);
  });

  emailQueueEvents.on("active", ({ jobId }) => {
    console.log(`Job ${jobId} is active`);
  });

  emailQueueEvents.on("completed", ({ jobId }) => {
    console.log(`Job ${jobId} completed`);
  });

  emailQueueEvents.on("failed", ({ jobId, failedReason }) => {
    console.log(`Job ${jobId} failed`);
    console.log("Reason:", failedReason);
  });

  emailQueueEvents.on("delayed", ({ jobId }) => {
    console.log(`Job ${jobId} delayed`);
  });
};

module.exports = {
  initializeQueueEvents,
};