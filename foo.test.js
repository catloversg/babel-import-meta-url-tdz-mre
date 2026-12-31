import { url } from "./foo.js";

test("reproduces ReferenceError", () => {
  expect(url).toBeDefined();
});
