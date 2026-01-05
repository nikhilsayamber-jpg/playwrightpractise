import{test,expect}from '@playwright/test';

test(" Radio buttons handling",async({page})=>{

    await page.goto("https://jqueryui.com/checkboxradio/");

    const iframe= await page.frameLocator('[class="demo-frame"]');

    await expect(iframe.locator("[for='radio-1']")).not.toBeChecked();

    await iframe.locator("[for='radio-1']").check();

    await expect(iframe.locator("[for='radio-1']")).toBeChecked();

    await iframe.locator("[for='radio-2']").check();
});

test("handling checkboxex",async({page})=>{

    await page.goto("https://jqueryui.com/checkboxradio/");

    const iframe= await page.frameLocator('[class="demo-frame"]');

    await expect(iframe.locator("[for='checkbox-1']")).not.toBeChecked();   
    await iframe.locator("[for='checkbox-1']").check();
    await expect(iframe.locator("[for='checkbox-1']")).toBeChecked();


})