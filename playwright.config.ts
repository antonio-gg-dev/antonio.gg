import { defineConfig } from 'playwright/test'

export default defineConfig({
  testMatch: 'pages/**/*.spec.ts',
  fullyParallel: true,
  workers: '25%',
  use: {
    actionTimeout: 5000,
    baseURL: 'http://localhost:5110',
    locale: 'es-ES',
    timezoneId: 'UTC',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:5110',
    reuseExistingServer: !process.env.CI,
  },
})
