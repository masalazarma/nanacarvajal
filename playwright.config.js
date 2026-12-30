/* Pruebas E2E: abren el sitio en un navegador real y lo usan como un visitante.
   Se ejecutan con "npm run test:e2e" */
const { defineConfig, devices } = require("@playwright/test");

const enGitHub = Boolean(process.env.CI);

module.exports = defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: enGitHub, // un test.only olvidado dejaría las demás sin correr
  retries: enGitHub ? 1 : 0,
  reporter: enGitHub ? [["github"], ["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4173/",
    trace: "on-first-retry",
  },
  projects: [
    { name: "computador", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run servidor",
    url: "http://127.0.0.1:4173/",
    reuseExistingServer: !enGitHub,
  },
});
