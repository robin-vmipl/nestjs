describe("Lifecycle Demo", () => {
  beforeAll(() => {
    console.log("Before all tests");
  });

  afterAll(() => {
    console.log("After all tests");
  });

  beforeEach(() => {
    console.log("Before each test");
  });

  afterEach(() => {
    console.log("After each test");
  });

  test("Test 1", () => {
    console.log("Running Test 1");
    expect(1 + 1).toBe(2);
  });

  test("Test 2", () => {
    console.log("Running Test 2");
    expect(2 + 2).toBe(4);
  });
});
