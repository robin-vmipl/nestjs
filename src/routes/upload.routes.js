const express = require("express");

const router = express.Router();

const upload = require("../config/multer");
const authMiddleware = require("../middlewares/auth.middleware");

const {
  uploadAvatar,
  uploadGallery,
  uploadProfile,
  uploadUserAvatar,
} = require("../controllers/upload.controller");

router.post("/avatar", upload.single("avatar"), uploadAvatar);
router.post("/gallery", upload.array("images", 5), uploadGallery);

router.post(
  "/profile",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "resume", maxCount: 1 },
    { name: "certificates", maxCount: 5 },
  ]),
  uploadProfile,
);

router.post(
  "/user-avatar",
  authMiddleware,
  upload.single("avatar"),
  uploadUserAvatar,
);

module.exports = router;
