import {test,expect} from '@playwright/test'
test('PageLoadStates',async({page})=>{

    await page.goto("https://techwithsuresh.lovable.app/test",{
        waitUntil:'domcontentloaded'
    })
    await page.waitForLoadState('load');
    await page.waitForLoadState('domcontentloaded')
    await page.waitForLoadState('networkidle')
})