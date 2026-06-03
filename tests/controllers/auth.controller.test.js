const request = require("supertest");

// ─── 1. Mock connect-redis FIRST (before session imports it) ──────────────────
jest.mock("connect-redis", () => ({
  RedisStore: jest.fn().mockImplementation(() => ({})),
}));

// ─── 2. Mock DB ───────────────────────────────────────────────────────────────
jest.mock("../../src/config/db", () => ({
  query: jest.fn(),
  execute: jest.fn(),
  getConnection: jest.fn().mockResolvedValue({
    query: jest.fn(),
    execute: jest.fn(),
    release: jest.fn(),
    beginTransaction: jest.fn(),
    commit: jest.fn(),
    rollback: jest.fn(),
  }),
  end: jest.fn().mockResolvedValue(),
}));

// ─── 3. Mock Redis ────────────────────────────────────────────────────────────
jest.mock("../../src/config/redis", () => ({
  redisClient: {
    sendCommand: jest.fn(),
    setEx: jest.fn(),
    get: jest.fn(),
    del: jest.fn(),
    isOpen: true,
  },
}));

// ─── 4. Mock Session ──────────────────────────────────────────────────────────
jest.mock("../../src/config/session", () => (req, res, next) => next());

// ─── 5. Mock Bull Board ───────────────────────────────────────────────────────
jest.mock("../../src/config/bullBoard", () => ({
  serverAdapter: {
    getRouter: jest.fn().mockReturnValue((req, res, next) => next()),
  },
}));

// ─── 6. Mock Rate Limiter ─────────────────────────────────────────────────────
jest.mock("../../src/middlewares/rateLimit.middleware", () => ({
  globalLimiter: (req, res, next) => next(),
  registerLimiter: (req, res, next) => next(),
  loginLimiter: (req, res, next) => next(),
  refreshLimiter: (req, res, next) => next(),
  otpLimiter: (req, res, next) => next(),
}));

// ─── 7. Mock Auth Service ─────────────────────────────────────────────────────
jest.mock("../../src/services/auth.service");
const authService = require("../../src/services/auth.service");

// ─── App import MUST be last ──────────────────────────────────────────────────
const app = require("../../src/app");

// ─────────────────────────────────────────────────────────────────────────────

describe("Auth Controller Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {}); // silence error logs
  });

  afterAll(async () => {
    // Close DB pool so Jest can exit cleanly
    const pool = require("../../src/config/db");
    await pool.end?.();

    // If you have Bull queues initializing on import, destroy them too
    const { queue } = require("../../src/config/bullBoard");
    await queue?.close?.();
  });

  // ─── LOGIN ──────────────────────────────────────────────────────────────────
  describe("POST /api/auth/login", () => {
    test("should login successfully", async () => {
      authService.loginUser.mockResolvedValue({
        accessToken: "access-token",
        refreshToken: "refresh-token",
        user: { id: 1, name: "Admin", email: "admin@gmail.com", role: "user" },
      });

      const response = await request(app).post("/api/auth/login").send({
        email: "admin@gmail.com",
        password: "Test@1234",
      });

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Login successful");
      expect(authService.loginUser).toHaveBeenCalledWith(
        "admin@gmail.com",
        "Test@1234",
      );
    });

    test("should return validation error when body is empty", async () => {
      const response = await request(app).post("/api/auth/login").send({});

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test("should return invalid credentials error", async () => {
      authService.loginUser.mockRejectedValue({
        message: "Invalid email or password",
        statusCode: 401,
      });

      const response = await request(app).post("/api/auth/login").send({
        email: "admin@gmail.com",
        password: "Test@1234",
      });

      expect(response.statusCode).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  // ─── REGISTER ───────────────────────────────────────────────────────────────
  describe("POST /api/auth/register", () => {
    test("should register user successfully", async () => {
      authService.registerUser.mockResolvedValue({
        id: 1,
        name: "Admin",
        email: "admin@gmail.com",
      });

      const response = await request(app).post("/api/auth/register").send({
        name: "Admin",
        email: "admin@gmail.com",
        password: "Test@1234",
      });

      expect(response.statusCode).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("User registered successfully");
    });

    test("should return validation error when body is empty", async () => {
      const response = await request(app).post("/api/auth/register").send({});

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    test("should return duplicate email error", async () => {
      authService.registerUser.mockRejectedValue({
        message: "Email already exists",
        statusCode: 409,
      });

      const response = await request(app).post("/api/auth/register").send({
        name: "Admin",
        email: "admin@gmail.com",
        password: "Test@1234",
      });

      expect(response.statusCode).toBe(409);
      expect(response.body.success).toBe(false);
    });
  });

  // ─── REFRESH TOKEN ───────────────────────────────────────────────────────────
  describe("POST /api/auth/refresh", () => {
    test("should refresh token successfully", async () => {
      authService.refreshAccessToken.mockResolvedValue({
        accessToken: "new-access-token",
        refreshToken: "new-refresh-token",
      });

      const response = await request(app).post("/api/auth/refresh").send({
        refreshToken: "old-refresh-token",
      });

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Token refreshed successfully");
    });

    test("should return validation error when body is empty", async () => {
      const response = await request(app).post("/api/auth/refresh").send({});

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});
