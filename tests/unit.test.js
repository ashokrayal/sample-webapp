const { increment } = require("../app");

test("increment adds 1", () => {
  expect(increment(5)).toBe(6);
});