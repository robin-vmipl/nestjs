const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const registerUser = async (name, email, password) => {
  const [existing] = await pool.query("SELECT id FROM users WHERE email=?", [
    email,
  ]);

  if (existing.length > 0) {
    const err = new Error("Email already exists");
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role)VALUES(?,?,?,?)",
    [name, email, hashedPassword, "user"],
  );

  return {
    id: result.insertId,
    name,
    email,
  };
};

const loginUser = async (email, password) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);

  const user = rows[0];

  if (!user) {
    const err = new Error("Invalid email or password");
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const err = new Error("Invalid email or password");
    err.statusCode = 401;
    throw err;
  }

  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  // GENERATE TOKENS
  const accessToken = generateAccessToken(payload);

  const refreshToken = generateRefreshToken(payload);

  // STORE REFRESH TOKEN
  await pool.query("UPDATE users SET refresh_token = ? WHERE id = ?", [
    refreshToken,
    user.id,
  ]);

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
    },
  };
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    const err = new Error("Refresh token required");
    err.statusCode = 401;
    throw err;
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    const err = new Error("Invalid or expired refresh token");
    err.statusCode = 401;
    throw err;
  }
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    const err = new Error("Invalid or expired refresh token");
    err.statusCode = 401;
    throw err;
  }

  // check token exists in DB
  const [rows] = await pool.query(
    "SELECT id, email, refresh_token FROM users WHERE id = ?",
    [decoded.id],
  );

  const user = rows[0];

  if (!user || user.refresh_token !== refreshToken) {
    const err = new Error("Refresh token not valid");
    err.statusCode = 401;
    throw err;
  }

  // token rotation (BEST PRACTICE)
  const newAccessToken = generateAccessToken({
    id: user.id,
    email: user.email,
  });
  const newRefreshToken = generateRefreshToken({
    id: user.id,
    email: user.email,
  });

  // update DB with new refresh token
  await pool.query("UPDATE users SET refresh_token = ? WHERE id = ?", [
    newRefreshToken,
    user.id,
  ]);

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

const logoutUser = async (userId) => {
  await pool.query("UPDATE users SET refresh_token = NULL WHERE id = ?", [
    userId,
  ]);

  return true;
};

module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
};
