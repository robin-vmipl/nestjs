// tests/services/auth.service.test.js

const bcrypt = require("bcrypt");
const pool = require("../../src/config/db");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../src/utils/token");

const { loginUser } = require("../../src/services/auth.service");

jest.mock("bcrypt");
jest.mock("../../src/config/db");
jest.mock("../../src/utils/token");

describe("Auth Service - Login", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should login user successfully", async () => {
    const fakeUser = {
      id: 1,
      name: "Robin",
      email: "robin@test.com",
      password: "hashed-password",
      role: "user",
      created_at: new Date(),
    };

    pool.query.mockResolvedValueOnce([[fakeUser]]).mockResolvedValueOnce([{}]);

    bcrypt.compare.mockResolvedValue(true);

    generateAccessToken.mockReturnValue("access-token");
    generateRefreshToken.mockReturnValue("refresh-token");

    const result = await loginUser("robin@test.com", "123456");

    expect(result.accessToken).toBe("access-token");
    expect(result.refreshToken).toBe("refresh-token");
    expect(result.user.email).toBe("robin@test.com");
  });
});
