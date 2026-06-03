const fs = require("fs");
const path = require("path");

const uploadService = require("../services/upload.service");
const imageService = require("../services/image.service");
const ApiResponse = require("../utils/ApiResponse");

//Single file upload
const uploadAvatar = async (req, res, next) => {
  try {
    return ApiResponse.success(res, "Avatar uploaded successfully", {
      filename: req.file?.filename,
      path: req.file?.path,
    });
  } catch (err) {
    next(err);
  }
};

//Multiple file upload
const uploadGallery = async (req, res) => {
  const files = req.files.map((file) => ({
    filename: file.filename,
    path: file.path,
  }));

  return ApiResponse.success(res, "Files uploaded successfully", files);
};

//upload multiple fields with different file types
const uploadProfile = (req, res) => {
  return ApiResponse.success(res, "Profile files uploaded successfully", {
    avatar: req.files.avatar?.[0] || null,
    resume: req.files.resume?.[0] || null,
    certificates: req.files.certificates || [],
  });
};

const uploadUserAvatar = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const filename = req.file.filename;

    // Get old avatar before updating
    const oldAvatar = await uploadService.getUserAvatar(userId);

    // Optimize uploaded image
    const { avatarFilename, thumbnailFilename } =
      await imageService.optimizeAvatar(filename);

    // Delete previous avatar
    if (oldAvatar?.avatar) {
      const oldPath = path.join(
        __dirname,
        "..",
        "uploads",
        "avatars",
        oldAvatar.avatar,
      );

      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // Update DB with new avatar
    await uploadService.updateUserAvatar(
      userId,
      avatarFilename,
      thumbnailFilename,
    );

    return ApiResponse.success(res, "Avatar updated successfully", {
      avatar: avatarFilename,
      thumbnail: thumbnailFilename,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadAvatar,
  uploadGallery,
  uploadProfile,
  uploadUserAvatar,
};
