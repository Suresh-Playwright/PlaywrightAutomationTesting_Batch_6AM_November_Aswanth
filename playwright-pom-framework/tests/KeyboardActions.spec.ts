import {test,expect} from '@playwright/test'

test('KeyboardActions',async({page})=>{
   
    await page.goto("https://techwithsuresh.lovable.app/test#keyboard-actions");
     
    const inputField = page.locator('#test-keyboard-input');

    await inputField.click();

    await page.keyboard.press('Enter');

    await page.keyboard.type('Hello World');

    await page.keyboard.down('Shift');

    await page.keyboard.up('Shift');

    await page.keyboard.insertText('Hello World');


});