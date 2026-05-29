const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const otpRoutes = require("./routes/otp.routes");

const errorMiddleware = require("./middlewares/error.middleware");

const { globalLimiter } = require("./middlewares/rateLimit.middleware");

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use(globalLimiter);

// app.get("/", (req, res) => {
//   res.send("API is running...");
// });
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/otp", otpRoutes);

app.use(errorMiddleware);

module.exports = app;
