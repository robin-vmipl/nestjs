const express = require("express");

const sessionController = require("../controllers/session.controller");

const router = express.Router();

router.post("/login", sessionController.login);

router.get("/me", sessionController.getMe);

router.post("/logout", sessionController.logout);

module.exports = router;
