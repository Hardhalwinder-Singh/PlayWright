// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 4000
  },
  reporter: 'html',

  use: {
  
    browserName: 'chromium',
    fullPage: true,
    maximized: true,
    headless: false, // to see the browser in action
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  
  },


  // OR
  // export default defineConfig({
  // testDir: './tests/UIBasictest.spec.js',
  // timeout: 40 * 1000,
  // expect: {
  //   timeout: 40000
  // },
  // reporter: 'html',
  
  // use: {
  
  //   browserName: 'chromium',
  //   fullPage: true,
  //   maximized: true,

  //   /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  
  // },

});
// module.exports = config; // means defineConfig is the default
//  export of this file and it can be imported in other files using
//  require or import statement and will be used accross whole project

