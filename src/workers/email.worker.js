const { Worker } = require("bullmq");

const { connection } = require("../config/queue");

const emailWorker = new Worker(
  "emailQueue",

  async (job) => {
    // console.log("================================");
    // console.log("Processing Email Job");
    // console.log("Job ID:", job.id);
    // console.log("Time:", new Date().toISOString());

    // console.log("Job Data:", job.data);

    // throw new Error("SMTP Server Down"); //for creating error scenario

    // await new Promise((resolve) => setTimeout(resolve, 3000));

    // console.log(`Email sent to ${job.data.email}`);
    // console.log("================================");

    console.log(`Started Job ${job.id} at`, new Date().toISOString());

    await new Promise((resolve) => setTimeout(resolve, 5000));

    console.log(`Finished Job ${job.id} at`, new Date().toISOString());
  },

  {
    connection,
    concurrency: 5,
  },
);

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

emailWorker.on("failed", (job, error) => {
  console.log("================================");
  console.log("Job Failed");
  console.log("Job ID:", job.id);
  console.log("Attempts:", job.attemptsMade);
  console.log("Error:", error.message);
  console.log("================================");
});

module.exports = emailWorker;
