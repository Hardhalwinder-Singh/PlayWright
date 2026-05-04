// Importing test module from Playwright test library
const {test, expect} = require('@playwright/test'); 
const { assert } = require('node:console');

//to use await dunction we need to make the function async else await will not work and it will give error
//function without name is called ananymous or use ()=>{} to make it ananymous function
test.only('Browser context playwright test', async ({browser}) =>
{
    //if we want to pass optiones to the browser then we can do it like this
   const context = await browser.newContext(); //launch new browser instance
   const page = await context.newPage(); //open new page in the browser
   await page.goto('https://practicetestautomation.com/practice-test-login/'); //navigate to google.com

   let pageTitle = await page.title(); //get the title of the page

   await expect(pageTitle).toBe('Test Login | Practice Test Automation'); //assert the title of the page is Google using expect with toBe
   await expect(page).toHaveTitle('Test Login | Practice Test Automation'); //assert the title of the page is Google using expect with toHaveTitle

//  Page Locators CSS path and Xpath
   const usernameLocator = await page.locator('[name="username"]');
   const passwordLocator = await page.locator('#password');
   const submitBtnLocator = await page.locator('.btn');

   // css selector
//    let username = await page.locator('[name="username"]').fill('student'); //fill the username field with student

     try {
        if (await usernameLocator.isVisible()) {
        console.log('Username field is visible');
        await usernameLocator.fill('student');
     }
     } catch (error) {throw new Error('Username field is not visible');}

        
     try {
        if (await passwordLocator.isVisible()) {
        console.log('Password field is visible');
        await passwordLocator.fill('Password123');
     }
     } catch (error) {throw new Error('Password field is not visible');}
        
     try {
        if (await submitBtnLocator.isVisible()) {
        console.log('Submit button is visible');
        let submitbtnText = await submitBtnLocator.textContent(); //get the text of the submit button
        console.log(submitbtnText);
        expect(submitbtnText).toContain("Submit"); //assert the text of the submit button contains Submit
        await submitBtnLocator.click();

    
     }
     } catch (error) {throw new Error('Submit button is not visible'); }


     async function assertWelcomeMessage() {

     }



  
   await expect(page.locator('h1.post-title')).toBeVisible(); //assert the welcome message is visible
   await expect(page.locator('h1.post-title')).toHaveText('Logged In Successfully'); //assert the welcome message is Logged In Successfully


}
);

test('Page playwright test', async ({page}) =>
{

   await page.goto('https://www.youtube.com'); //navigate to youtube.com
  let  pageTitle = await page.title(); //get the title of the page
  await expect(pageTitle).toBe('YouTube'); //assert the title of the page is YouTube using expect with toBe
   await expect(page).toHaveTitle('YouTube'); //assert the title of the page is YouTube using expect with toHaveTitle

}
);