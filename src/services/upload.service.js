const pool = require("../config/db");

const ApiResponse = require("../utils/ApiResponse");

const updateUserAvatar = async (userId, avatar, avatarThumb) => {
  await pool.query(
    `
    UPDATE users
    SET avatar = ?, avatar_thumb = ?
    WHERE id = ?
    `,
    [avatar, avatarThumb, userId],
  );
};

const getUserAvatar = async (userId) => {
  const [rows] = await pool.query(
    "SELECT avatar, avatar_thumb FROM users WHERE id = ?",
    [userId],
  );

  return rows[0];
};

module.exports = {
  updateUserAvatar,
  getUserAvatar,
};
