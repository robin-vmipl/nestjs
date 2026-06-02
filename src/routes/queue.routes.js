const express = require("express");

const queueController = require("../controllers/queue.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRoles = require("../middlewares/rbac.middleware");

const router = express.Router();

router.post(
  "/email",
  authMiddleware,
  authorizeRoles("admin"),
  queueController.addEmailJob,
);

module.exports = router;
