const { expect } = require('@playwright/test');

async function locators(page)
{
    const emailLocator = await page.locator('#userEmail');
    const passwordLocator = await page.locator('#userPassword');
    const signInBtnLocator = await page.locator('#login');
    const shoesTextLocator = await page.locator('h5 > b:has-text("ADIDAS ORIGINAL")');
    const productBoxLocator = await page.locator('.card-body');

    return {
        emailLocator,
        passwordLocator,
        signInBtnLocator,
        shoesTextLocator,
        productBoxLocator
    };
}

module.exports = { locators };
