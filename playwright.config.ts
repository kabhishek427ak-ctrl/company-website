import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
  },
  webServer: [
    {
      command: "node scripts/test-cms.mjs",
      url: "http://127.0.0.1:1337/health",
      reuseExistingServer: !process.env.CI,
      timeout: 10_000,
    },
    {
      command: "npm run dev -- --hostname 0.0.0.0",
      url: "http://localhost:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        STRAPI_URL: "http://127.0.0.1:1337",
        NEXT_SITE_URL: "http://localhost:3000",
        NEXT_TELEMETRY_DISABLED: "1",
      },
    },
  ],
});
