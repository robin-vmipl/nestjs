const { generateOTP } = require("../../src/utils/otp");

describe("OTP Generation", () => {
  test("should generate a 6 digit numeric OTP", () => {
    const otp = generateOTP();

    expect(otp).toHaveLength(6);
    expect(Number.isInteger(Number(otp))).toBe(true);
  });
});
