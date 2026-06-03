const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const sessionMiddleware = require("./config/session");

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const otpRoutes = require("./routes/otp.routes");
const sessionRoutes = require("./routes/session.routes");
const pubsubRoutes = require("./routes/pubsub.routes");
const queueRoutes = require("./routes/queue.routes");
const uploadRoutes = require("./routes/upload.routes");

const errorMiddleware = require("./middlewares/error.middleware");

const { globalLimiter } = require("./middlewares/rateLimit.middleware");

const { serverAdapter } = require("./config/bullBoard");

const app = express();
app.set("trust proxy", 1);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api", globalLimiter);
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(sessionMiddleware);

app.get("/ip", (req, res) => {
  res.json({
    ip: req.ip,
    headers: req.headers["x-forwarded-for"],
    socket: req.socket.remoteAddress,
  });
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/pubsub", pubsubRoutes);
app.use("/api/queue", queueRoutes);
app.use("/api/upload", uploadRoutes);

app.use("/admin/queues", serverAdapter.getRouter());

app.use(errorMiddleware);

module.exports = app;
