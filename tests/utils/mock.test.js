describe("Mock function demo", () => {
  test("Should verify mock calls", () => {
    const sendEmail = jest.fn();

    sendEmail("robin@gmail.com");

    expect(sendEmail).toHaveBeenCalled();
    expect(sendEmail).toHaveBeenCalledWith("robin@gmail.com");
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  test("Should verify mock return value", () => {
    const generateToken = jest.fn();

    generateToken.mockReturnValue("fake-jwt-token");

    const result = generateToken();

    expect(result).toBe("fake-jwt-token");
  });
});
