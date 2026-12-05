import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
dotenv.config();


function resolveBaseURL():string {

  //s
  if (process.env.BASE_URL) return process.env.BASE_URL;

  // if BASE_URL not defined in .env then check TTA_ENV parameter and resolve the URL with below:
  const env = (process.env.TTA_ENV || 'qa').toLowerCase();  // (process.env.TTA_ENV || 'qa') means if process.env.TTA_URL is truthy(have value)
                                                            // then return that value if not by default return qa string.

  switch (env) {

    // if env value is api then use API_BASE_URL value from .env
    case 'api':
      return process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com';
    
    // if env value is dev or local then use DEV_BASE_URL value from .env
    case 'dev':
    case 'local':
      return process.env.DEV_BASE_URL || 'http://localhost:3000';
    
    case 'stg':
    case 'stage':
    case 'staging':
      return process.env.STG_BASE_URL || 'https://stage.thetestingacademy.com';
    
    case 'prod':
    case 'production':
      return process.env.PROD_BASE_URL || 'https://app.thetestingacademy.com';
    
    case 'qa':
    default:
      return process.env.QA_BASE_URL || 'https://app.thetestingacademy.com';
  }
}


export default defineConfig({
  testDir: './src/tests',
  /* Run tests in files in parallel */

  timeout: 60_000,  // 60 seconds

  expect: {
    timeout: 10_000,
  },

  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html'],
    ['list']
  ],


  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: resolveBaseURL(),
    screenshot: 'only-on-failure',
    video: 'on',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },


    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
