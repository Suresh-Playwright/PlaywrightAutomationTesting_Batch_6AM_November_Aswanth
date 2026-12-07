import {test as base} from  '@playwright/test'

type MyFixtures={ appPage:string};

export const test= base.extend<MyFixtures>({

    appPage: async({page},use)=>{

        await page.goto("https://www.google.com")
        await use(await page.title());
    }
    
})
export {expect} from '@playwright/test'