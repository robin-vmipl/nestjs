const express = require("express");
const pubsubController = require("../controllers/pubsub.controller");

const router = express.Router();

router.post("/publish", pubsubController.publishMessage);

module.exports = router;
