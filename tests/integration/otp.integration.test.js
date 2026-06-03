const { generateOTP } = require("../../src/utils/otp");

describe("OTP Integration", () => {
  test("generated OTP should be valid", () => {
    const otp = generateOTP();

    expect(otp).toMatch(/^\d{6}$/);
  });

  test("two OTPs should not be equal", () => {
    const otp1 = generateOTP();
    const otp2 = generateOTP();

    expect(otp1).not.toBe(otp2);
  });
});
