// src/utils/token.js

const jwt = require("jsonwebtoken");

jest.mock("jsonwebtoken");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../src/utils/token");

describe("Token Utility", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should generate access token", () => {
    jwt.sign.mockReturnValue("fake-access-token");

    const payload = { id: 1, email: "robin@gmail.com" };

    const token = generateAccessToken(payload);

    expect(jwt.sign).toHaveBeenCalledWith(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    });
  });

  test("should generate refresh token", () => {
    jwt.sign.mockReturnValue("fake-refresh-token");

    const payload = {
      id: 1,
      email: "robin@gmail.com",
    };

    const token = generateRefreshToken(payload);

    expect(token).toBe("fake-refresh-token");

    expect(jwt.sign).toHaveBeenCalledWith(
      payload,
      process.env.JWT_REFRESH_SECRET,
      {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
      },
    );
  });
});
