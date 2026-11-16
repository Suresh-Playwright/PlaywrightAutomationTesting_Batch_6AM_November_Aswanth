import {test,expect,chromium} from '@playwright/test'
test("Launching Browser",async()=>{


const browser= await chromium.launch({headless: false});
const context= await browser.newContext();
const page= await context.newPage();
await page.goto("https://techwithsuresh.lovable.app/test")
console.log("Browser Launched");


// Locators Actions

await page.getByTestId("test-click-button").click();
await page.getByTestId("test-double-click-button").dblclick();
await page.getByTestId("test-nav-forms").click();
await page.getByTestId("test-input-text").fill("Suresh");
await page.getByTestId("test-input-text").clear("Suresh");
await page.getByTestId("test-input-text").type("Suresh");
await page.getByTestId("test-nav-keyboard-actions").click();
await page.getByTestId("test-keyboard-input").press('Enter');
await page.getByTestId("test-keyboard-input").press('Tab');
await page.getByTestId("test-keyboard-input").press('Escape');
await page.getByTestId("test-keyboard-input").press('Control+A');













})