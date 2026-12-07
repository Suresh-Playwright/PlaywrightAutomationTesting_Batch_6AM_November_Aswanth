import {test,expect} from '@playwright/test'

test.describe('Login Test Scenarios',async()=>{

    test.beforeAll(async()=>{
        console.log("Before All : Test Execution started")
    })
    test.beforeEach(async({page})=>{
        console.log("Open SauceDemo Application");
        await page.goto("https://www.saucedemo.com")
    })
    test.fixme('Verify Login Page',async({page})=>{
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await expect(page).toHaveTitle(/Swag Labs/)
    })
    test.skip("Verify Login Process is completed",async({page})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })
    test.afterEach(async()=>{
        console.log("Clean the test cases")
    })
    test.afterAll(async()=>{
        console.log("Report is Generated")
    })

})