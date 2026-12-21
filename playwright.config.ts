import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

const HRM_AUTH_FILE = 'playwright/.auth/hrm-admin.json';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    // SauceDemo project
    {
      name: 'saucedemo',
      testDir: './tests/saucedemo',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.baseUrl,
        testIdAttribute: 'data-test',
      },
    },

    // OrangeHRM auth setup project 
    {
      name: 'orangehrm-setup',
      testDir: './tests/orangehrm',
      testMatch: /.*\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.hrmBaseUrl,
      },
    },

    // OrangeHRM project (reuses saved se)
    {
      name: 'orangehrm',
      testDir: './tests/orangehrm',
      testIgnore: /.*\.setup\.ts/,
      dependencies: ['orangehrm-setup'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.hrmBaseUrl,
        storageState: HRM_AUTH_FILE,
      },
    },
  ],
});