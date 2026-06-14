const { test, expect } = require('@playwright/test');
const { locators } = require('./locators');

test('Shopping Cart Test', async ({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login'); //navigate to google.com
    let pageTitle = await page.title(); //get the title of the page
    console.log(pageTitle);
    // Defining locators for email, password and sign in button using the locators function
    const {emailLocator, passwordLocator, signInBtnLocator, shoesTextLocator, productBoxLocator} =  await locators(page);
    await emailLocator.fill('anshika@gmail.com');
    await passwordLocator.fill('Iamking@000');
    await page.waitForTimeout(2000);
    await Promise.all([
        page.waitForNavigation(),
        signInBtnLocator.click()
    ]);
    
    console.log(await shoesTextLocator.textContent()); //get the text content of the shoes text locator and print it
   

     
    for (const element of (await productBoxLocator.all())) //get all the product names and store them in an array
    {
        const text = await element.locator('b').textContent();
        
        if (text.trim() === 'ADIDAS ORIGINAL') //check if the text of the product name is ADIDAS ORIGINAL
        {
            console.log('ADIDAS ORIGINAL is present in the product list');
            await element.locator('button:has-text("Add To Cart")').isVisible();
        await expect(element.locator('button:has-text("Add To Cart")')).toBeEnabled(); //assert the add to cart button is enabled
            await element.locator('button:has-text("Add To Cart")').click();
            break; //break the loop if the product is found
        }
            //assert add to cart button is enabled
            

    }
   

        
    

});