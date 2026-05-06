// Importing test module from Playwright test library
const {test, expect} = require('@playwright/test'); 
const { assert } = require('node:console');
const { text } = require('node:stream/consumers');

test('Child Window test', async ({browser}) => 
{

    const context = await browser.newContext(); //launch new browser instance
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); //navigate to google.com


   const usernameLocator = await page.locator('[name="username"]');
   const passwordLocator = await page.locator('#password');
   const signInBtnLocator = await page.locator('#signInBtn');
   const dropDownLocator = await page.locator('select.form-control');
   
   const radioBtnLocator = await page.locator("span.radiotextsty, span:has-text('Admin')");
   const adminRadioButton =  await radioBtnLocator.getByText('Admin');
   const userRadioButton =  await radioBtnLocator.getByText('User');
   const blinkingTextLocator = await page.locator(`a[href*='ra']`);
   const blinkingTextLocatorOtherWindow = await page.locator(`a[href='https://techsmarthire.com/']`);

  const [DocumentTextWindow] = await Promise.all([ 
            context.waitForEvent('page'), //wait for the new page to open
            blinkingTextLocator.click() //click on the blinking text    
    ]);
    await page.waitForTimeout(4000);
    console.log(await DocumentTextWindow.title());

  
   
    let text = await DocumentTextWindow.locator('.im-para.red').textContent();
    console.log(text);

    let mentor = await DocumentTextWindow.locator(`a:has-text("mentor@")`).textContent();
    
      console.log(mentor);
    
      await page.bringToFront(); //bring the parent page to front
      await page.locator('#username').fill(`rahulshettyacademy`); 
      await page.locator('#password').fill('Learning@830$3mK2');
    //   await page.locator('#signInBtn').click();
      await page.waitForTimeout(4000);

    if ((blinkingTextLocatorOtherWindow.isVisible()) && (blinkingTextLocatorOtherWindow.isEnabled())) {
    const [techsmartWindow] = await Promise.all([
            context.waitForEvent('page'), //wait for the new page to open
            blinkingTextLocatorOtherWindow.click({ position: { x: 80, y: 0 } }) //click on the blinking text in the parent page to open another child window
        ]);
         await page.waitForTimeout(4000);
         console.log(await techsmartWindow.title());
    }

      context.pages().forEach(page => console.log(page.url())); //print the url of all the pages opened in the context

  
}       
);