const pool = require("../config/db");
const { redisClient } = require("../config/redis");
const { clearUserCache } = require("../utils/cache.util");

const createUser = async (name, email) => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
  );

  await clearUserCache();
  return { id: result.insertId, name, email };
};

const getAllUsers = async (page, limit, search, sortBy, order) => {
  const offset = (page - 1) * limit;

  const allowedSortFields = ["id", "name", "email", "created_at"];

  if (!allowedSortFields.includes(sortBy)) {
    sortBy = "id";
  }

  order = order.toUpperCase() === "ASC" ? "ASC" : "DESC";

  const cacheKey = `users:${page}:${limit}:${search || ""}:${sortBy}:${order}`;

  // CHECK CACHE
  const cachedUsers = await redisClient.get(cacheKey);

  if (cachedUsers) {
    console.log("Returning users from Redis cache");

    return JSON.parse(cachedUsers);
  }

  let whereClause = "";
  let values = [];

  if (search) {
    whereClause = "WHERE name LIKE ? OR email LIKE ?";

    values.push(`%${search}%`, `%${search}%`);
  }

  // TOTAL COUNT
  const [countResult] = await pool.query(
    `SELECT COUNT(*) as total
     FROM users
     ${whereClause}`,
    values,
  );

  const total = countResult[0].total;

  // USERS
  const [rows] = await pool.query(
    `SELECT id, name, email, created_at
     FROM users
     ${whereClause}
     ORDER BY ${sortBy} ${order}
     LIMIT ? OFFSET ?`,
    [...values, Number(limit), Number(offset)],
  );

  const responseData = {
    users: rows,
    total,
  };

  // STORE IN REDIS
  await redisClient.setEx(cacheKey, 3600, JSON.stringify(responseData));

  console.log("Returning users from MySQL database and caching in Redis");

  return responseData;
};

const getUserById = async (id) => {
  const [rows] = await pool.query(
    "SELECT id, name, email, avatar, avatar_thumb FROM users WHERE id = ?",
    [id],
  );

  const user = rows[0];

  if (!user) return null;

  return {
    ...user,
    avatar: user.avatar
      ? `${process.env.APP_URL}/uploads/avatars/${user.avatar}`
      : null,
    avatar_thumb: user.avatar_thumb
      ? `${process.env.APP_URL}/uploads/avatars/${user.avatar_thumb}`
      : null,
  };
};

const updateUser = async (id, name, email) => {
  const [result] = await pool.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id],
  );

  if (result.affectedRows > 0) {
    await clearUserCache();
  }

  const [rows] = await pool.query("SELECT  *  FROM users where id = ?", [id]);
  return rows[0];
};

const deleteUser = async (id) => {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);

  if (result.affectedRows > 0) {
    await clearUserCache();
  }
  return result.affectedRows;
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
