//=========================================================================================================================================

import dotenv from 'dotenv';

dotenv.config();  //--> dotenv.config() is a function provided by the dotenv npm package. 
                  //    Its main purpose is to read environment variables from a .env file and load them into process.env 
                  //    so that your application can access them using "process.env.{variable name from .env file}".


function resolveBaseURL_firstWay(): string {

  if (process.env.BASE_URL) return process.env.BASE_URL;

  // if BASE_URL not defined in .env then check TTA_ENV parameter and resolve the URL with below:
  const env = (process.env.TTA_ENV || 'qa').toLowerCase();  // (process.env.TTA_ENV || 'qa') means if process.env.TTA_URL is truthy(have value)
                                                            // then return that value if not by default return 'qa' string.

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

//=========================================================================================================================================

import { envOr } from '@config/env';

function resolveBaseURL_secondWay(): string {

  // First check BASE_URL:
  const baseURL = envOr('BASE_URL', '');

  if (baseURL) {
    return baseURL;
  }

  // Second priority: TTA_ENV
  const env = envOr('TTA_ENV', 'qa').toLowerCase();

  switch (env) {

    case 'api':
      return envOr('API_BASE_URL', 'https://restful-booker.herokuapp.com');

    case 'dev':
    case 'local':
      return envOr('DEV_BASE_URL', 'http://localhost:3000');

    case 'stg':
    case 'stage':
    case 'staging':
      return envOr('STG_BASE_URL', 'https://stage.thetestingacademy.com');

    case 'prod':
    case 'production':
      return envOr('PROD_BASE_URL', 'https://app.thetestingacademy.com');

    case 'qa':
    default:
      return envOr('QA_BASE_URL', 'https://app.thetestingacademy.com');
  }
}

//======================================================================================================================================


import { defineConfig, devices } from '@playwright/test';

export default defineConfig({       //--> calling defineconfig function and sending a obejct of key value pair as an argument value

  testDir: './src/tests',           //--> Specifies the directory where Playwright should look for test files.
  timeout: 60_000,  // 60 seconds   //--> This defines the maximum execution time allowed for an individual test. 60_000 = 60 seconds

  expect: {                         //--> This controls how long Playwright waits for an auto-retrying assertion to pass.
    timeout: 10_000,
  },

  fullyParallel: true,              //--> Allows individual tests to run in parallel, including tests within the same test file.


//========================================================================================================================================
 
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  // above three properties work together

//========================================================================================================================================

  reporter: [['html'], ['list']],   //-->  | Reporter	|  Purpose                                          |
                                    //     | html	    |  Generates an interactive HTML report             |
                                    //     | list	    |  Displays test execution results in the terminal  |

//========================================================================================================================================

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    // Base URL to use in actions like `await page.goto('')`.
    // baseURL: resolveBaseURL_firstWay(),
    baseURL: resolveBaseURL_secondWay(),   //--> this function retrieve env info from ./src/config/env.ts file

    // test related configurations.
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    // Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer
    trace: 'on-first-retry',
    headless: false,
  },
//========================================================================================================================================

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

  // Run your local dev server before starting the tests.
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
}


);
