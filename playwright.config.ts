import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4329";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: { baseURL: url },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Serves dist/, so run `npm run build` first.
  webServer: { command: "npm run preview -- --port 4329", url },
});
