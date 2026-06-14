// Importing test module from Playwright test library
const {test, expect} = require('@playwright/test'); 
const { assert } = require('node:console');

test('Radio and Dropdown test', async ({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); //navigate to google.com
    let pageTitle = await page.title(); //get the title of the page

   await expect(pageTitle).toBe('LoginPage Practise | Rahul Shetty Academy'); //assert the title of the page is Google using expect with toBe
   await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy'); //assert the title of the page is Google using expect with toHaveTitle

//  Page Locators CSS path and Xpath
   const usernameLocator = await page.locator('[name="username"]');
   const passwordLocator = await page.locator('#password');
   const signInBtnLocator = await page.locator('#signInBtn');
   const dropDownLocator = await page.locator('select.form-control');
   
   const radioBtnLocator = await page.locator('span.radiotextsty:has-text("Admin")');
  console.log(await radioBtnLocator.textContent()); //get the text content of the radio button with text Admin and User
   const adminRadioButton =  await radioBtnLocator.getByText('Admin');
   const userRadioButton =  await radioBtnLocator.getByText('User');
   const blinkingTextLocator = await page.locator(`a[href*='ra']`);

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
        if (await adminRadioButton.isVisible()) {
        console.log('Admin radio button is visible');
         //click on the radio button with text Admin
        await adminRadioButton.click();
        console.log('Admin radio button is checked: ' + await adminRadioButton.isChecked()); //check if the radio button with text Admin is checked
        await expect(adminRadioButton).toBeChecked();
       }  
    }catch (error) {throw new Error('Admin radio button is not visible');}
        
    try {
        if (await dropDownLocator.isVisible()) {
        console.log('Dropdown is visible');
        await dropDownLocator.selectOption('consult');
        await page.waitForTimeout(4000); //select the option with value consult
       }  
    }catch (error) {throw new Error('Dropdown is not visible');}


    await expect(blinkingTextLocator).toContainClass('blinkingText');
    await expect(blinkingTextLocator).toHaveAttribute('class', 'blinkingText'); //assert the blinking text is visible

     try {
        if (await signInBtnLocator.isVisible()) {
        console.log('Sign In button is visible');
        let signIn = await signInBtnLocator.getAttribute('value'); //get the value of the sign in button (input elements use value, not textContent)
        console.log(signIn);
        expect(signIn).toContain("Sign In"); //assert the text of the sign in button contains Sign In
        await signInBtnLocator.click();
     }
     }catch (error) {throw new Error('signIn field is not visible');}

    

});