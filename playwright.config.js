import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  use: { baseURL: process.env.BASE_URL || 'http://localhost:5100' },
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run preview', port: 5100, reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'android', use: { ...devices['Pixel 5'], channel: 'chrome' } },
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
    { name: 'iphone-se', use: { ...devices['iPhone SE'] } },
    { name: 'iphone-orizzontale', use: { ...devices['iPhone 13 landscape'] } },
  ],
});
