// Importing test module from Playwright test library
// modules = jars in selenium
const {test, expect} = require('@playwright/test'); 
const { assert } = require('node:console');
const harry="";

//to use await function we need to make the function async else await will not work and it will give error
//function without name is called ananymous or use ()=>{} to make it ananymous function
//fixture is a function that runs before each test case and it is used to set up the test environment
//here we are using browser as parameter amd symtax is async function({browser}) => {} and we are using browser to launch the browser instance and create a new page in the browser and navigate to the url
// if we user browser fixture without {}, it will treat it as normal string not as playwright fixture and it will give error that browser is not defined
test.only('Browser context playwright test', async ({browser}) =>

{
    //if we want to pass optiones to the browser then we can do it like this
   const context = await browser.newContext(); //launch new browser instance
   const page = await context.newPage(); //open new page in the browser
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); //navigate to google.com

   let pageTitle = await page.title(); //get the title of the page

   await expect(pageTitle).toBe('LoginPage Practise | Rahul Shetty Academy'); //assert the title of the page is Google using expect with toBe
   await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy'); //assert the title of the page is Google using expect with toHaveTitle

//  Page Locators CSS path and Xpath
   const usernameLocator = await page.locator('[name="username"]');
   const passwordLocator = await page.locator('#password');
   const signInBtnLocator = await page.locator('#signInBtn');

   // css selector
//    let username = await page.locator('[name="username"]').fill('student'); //fill the username field with student

     try {
        if (await usernameLocator.isVisible()) {
        console.log('Username field is visible');
        await usernameLocator.clear(); //clear the username field before filling it
        await usernameLocator.fill('rahulshettyacademy'); //fill the username field with rahulshettyacademy
     }
     } catch (error) {throw new Error('Username field is not visible');}

        
     try {
        if (await passwordLocator.isVisible()) {
        console.log('Password field is visible');
        await passwordLocator.clear(); //clear the password field before filling it
        await passwordLocator.fill('Learning@830$3mK2');
     }
     } catch (error) {throw new Error('Password field is not visible');}
        
     try {
        if (await signInBtnLocator.isVisible()) {
        console.log('Sign In button is visible');
        let signIn = await signInBtnLocator.getAttribute('value'); //get the value of the sign in button (input elements use value, not textContent)
        console.log(signIn);
        expect(signIn).toContain("Sign In"); //assert the text of the sign in button contains Sign In
        await Promise.all([
            page.waitForNavigation(),
            signInBtnLocator.click()
        ]);
        
     }
     } catch (error) {throw new Error('SignIn block failed: ' + error.message); }

       console.log(await page.title()); //print the title of the page after clicking on the sign in button
   //   await page.locator('a:has-text(`Nokia Edge`)');
   //   console.log(await page.locator("a:has-text('Nokia Edge')").textContent());
    await page.waitForSelector('.card-title'); //wait for the card title to be visible
     const allTitles = (await page.locator('.card-title').allTextContents());//get all the card titles and convert them to string and trim the whitespace
     for (let title of allTitles) {
        console.log(title.trim()); //print the title of each card
     }

   
   //   await page.locator("//a[@href='#' and contains(text(), 'Nokia Edge')]").click(); //click on the Nokia Edge link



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

test("Hardhalwinder", async function({browser, page}) {
    browser = await browser.newContext(); //launch new browser instance
    page = await browser.newPage(); // create new page in the browser
    await page.goto('https://www.google.com'); //navigate to google.com
    await expect(page).toHaveTitle(/Google/);
    await page.title().then(title => console.log(title)); //print the title of the page
    await page.waitForTimeout(4000);
    console.log("This is a test case for Hardhalwinder Singh");
});