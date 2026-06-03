// tests/integration/auth.integration.test.js

jest.mock("../../src/config/session", () => {
  return (req, res, next) => next();
});

jest.mock("../../src/middlewares/rateLimit.middleware", () => ({
  globalLimiter: (req, res, next) => next(),
  loginLimiter: (req, res, next) => next(),
  registerLimiter: (req, res, next) => next(),
  refreshLimiter: (req, res, next) => next(),
}));

const request = require("supertest");
const app = require("../../src/app");

describe("Auth Integration Tests", () => {
  test("POST /api/auth/login should return validation error", async () => {
    const response = await request(app).post("/api/auth/login").send({});

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);
  });

  test("POST /api/auth/register should return validation error", async () => {
    const response = await request(app).post("/api/auth/register").send({});

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);
  });

  test("POST /api/auth/refresh should return validation error", async () => {
    const response = await request(app).post("/api/auth/refresh").send({});

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);
  });
});
