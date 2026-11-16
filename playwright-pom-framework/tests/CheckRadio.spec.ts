import {test,expect} from '@playwright/test'
test('CheckRadioButtons',async({page})=>{
    await page.goto("https://techwithsuresh.lovable.app/test#registration");

  // Check Boxes
    await page.getByTestId('test-reg-skill-javascript').check();
    await page.getByTestId('test-reg-skill-typescript').check();
    await page.getByTestId('test-reg-skill-typescript').uncheck();

    await page.getByTestId('test-reg-skill-playwright').setChecked(true);
    await page.getByTestId('test-reg-skill-selenium').setChecked(true);
    await page.getByTestId('test-reg-skill-selenium').setChecked(false);


    // Radio Buttons
    await page.getByTestId('test-reg-gender-male').check();
    await page.getByTestId('test-reg-gender-female').check();
  

    await page.getByTestId('test-reg-gender-male').setChecked(true);
    await page.getByTestId('test-reg-gender-female').setChecked(true);
    


    

});