const express = require("express");

const queueController = require("../controllers/queue.controller");

const router = express.Router();

router.post("/email", queueController.addEmailJob);

module.exports = router;
