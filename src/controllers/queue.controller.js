const ApiResponse = require("../utils/ApiResponse");

const { emailQueue } = require("../config/queue");

const addEmailJob = async (req, res, next) => {
  try {
    const { email, subject } = req.body;

    const job = await emailQueue.add(
      "sendEmail",
      {
        email,
        subject,
      },
      {
        delay: 10000, // 10 seconds delay
        // attempts: 3,
        attempts: 5 * 60 * 1000, // 5 minutes for production approach

        backoff: {
          type: "exponential",
          delay: 2000,
        },

        removeOnComplete: 100,
        removeOnFail: 50,
      },
    );

    return ApiResponse.success(res, "Email job added successfully", {
      jobId: job.id,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addEmailJob,
};
