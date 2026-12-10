import { defineConfig, devices } from '@playwright/test';

export const config = defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 2, // more workers overloads this machine and makes scroll-timing tests flaky
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 860 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'mobile-android', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-small', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 300_000,
  },
});

// Playwright requires a default export from its config file (tooling exception).
export default config;
