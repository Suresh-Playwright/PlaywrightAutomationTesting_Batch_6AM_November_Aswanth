import {test,expect} from '@playwright/test'
test('TextInputActions',async({page})=>{
    await page.goto("https://techwithsuresh.lovable.app/test#registration");


    // Click on Registration Form

    await page.getByTestId('test-nav-registration').click();

    await page.locator('#test-reg-first-name').fill('Suresh');

    await page.locator('#test-reg-first-name').clear();

    await page.getByTestId('test-reg-phone').press('Enter');

    await page.locator('#test-reg-email').pressSequentially('demo@shopease.test')





});