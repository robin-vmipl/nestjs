const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const optimizeAvatar = async (filename) => {
  const inputPath = path.join(__dirname, "..", "uploads", "avatars", filename);

  const avatarFilename = `avatar-${Date.now()}.jpg`;

  const thumbnailFilename = `thumb-${Date.now()}.jpg`;

  const avatarPath = path.join(
    __dirname,
    "..",
    "uploads",
    "avatars",
    avatarFilename,
  );

  const thumbnailPath = path.join(
    __dirname,
    "..",
    "uploads",
    "avatars",
    thumbnailFilename,
  );

  // Main avatar
  await sharp(inputPath)
    .resize(300, 300, {
      fit: "cover",
    })
    .jpeg({
      quality: 80,
      mozjpeg: true,
    })
    .toFile(avatarPath);

  // Thumbnail
  await sharp(inputPath)
    .resize(80, 80, {
      fit: "cover",
    })
    .jpeg({
      quality: 70,
      mozjpeg: true,
    })
    .toFile(thumbnailPath);

  fs.unlinkSync(inputPath);

  return {
    avatarFilename,
    thumbnailFilename,
  };
};

module.exports = {
  optimizeAvatar,
};
