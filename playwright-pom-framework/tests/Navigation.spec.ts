import {test,expect} from '@playwright/test'
test('Navigation Methods',async({page})=>{
    
    // Open Website
    await page.goto("https://techwithsuresh.lovable.app/test");

    await page.getByRole('link',{name:"E-Commerce Test"}).click();

    // Navigate Back

    await page.goBack();

    // Navigate Forward
    await page.goForward();

    // Referesh page
    await page.reload()

    //Current URL
    console.log(page.url())

    // Get Page Title
    console.log(await page.title())


})