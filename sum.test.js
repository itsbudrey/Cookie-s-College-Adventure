import { sum } from "./sum.js";
import { test, expect } from "@jest/globals";
test("adds 1 to 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});
