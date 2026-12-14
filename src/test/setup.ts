import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// reset the page and saved login between tests
afterEach(() => {
  cleanup();
  localStorage.clear();
});
