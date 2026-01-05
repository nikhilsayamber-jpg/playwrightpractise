import{test,expect}from'@playwright/test';

test('Handle mouse actions in Playwright',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    // right click action
    // await page.getByRole('button', {name:'start'}).click({button:'right'});

    // left click action
    // await page.getByRole('button', {name:'start'}).click({button:'left'});

    // duble click action
    // await page.getByRole('button', {name:'Copy Text'}).dblclick();

    // hover action
    // await page.getByRole('button', {name:'Point Me'}).hover();
    
    // click
    await page.getByRole('button', {name:'New Tab'}).click();
});