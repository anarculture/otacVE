// npm test: abre el landing local en Chromium, como lo ve el visitante
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "tests",
  outputDir: ".pw/resultados",
  reporter: "list",
  use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4173" },
  // por http y no file://: las fuentes precargadas con crossorigin fallan en file://
  webServer: { command: "python3 -m http.server 4173 --bind 127.0.0.1", url: "http://localhost:4173", reuseExistingServer: true, stderr: "ignore" },
});
