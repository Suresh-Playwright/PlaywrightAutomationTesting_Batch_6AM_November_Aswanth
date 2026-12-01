import {test, expect} from '@playwright/test'
test.describe('TestDescribe Login', async () => {
 
   
      test('Valid Login',async ({ page }) => {
         test.slow();
         await test.step('Step 1', async () => {
            await page.goto("https://techwithsuresh.lovable.app/test#login");
         });

         await test.step('Step 2', async () => {
            await page.getByTestId('test-nav-login').click();
         });
         await test.step('Step 3', async () => {
            await page.locator('#test-login-email').fill("");
         });
      });
   test.only('Valid Login',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#login");
   });
   test.skip('Invalid Login',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#login");
   });
   test.skip('Valid Registration',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#registration");
   })
   test('Invalid Registration',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#registration");
   })
   

});

test.describe.only('TestDescribe Registration', async () => {

   test.only('Valid Registration',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#registration");
   });
    test.skip('Invalid Registration',async ({ page }) => {   
    await page.goto("https://techwithsuresh.lovable.app/test#registration");
    })
    test.fixme('InValid Login Registration',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#login");
   });
    test.fail('InValid Login Registration',async ({ page }) => {
      await page.goto("https://techwithsuresh.lovable.app/test#login");
   });
    
});