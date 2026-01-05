import {test,expect}from '@playwright/test';

test('Handle drag and drop in Playwright',async({page})=>{

    await page.goto('https://jqueryui.com/droppable/');

    // switch to the frame
    const frame=page.frameLocator('.demo-frame');
    const source=frame.locator('#draggable');
    const target=frame.locator('#droppable');   
    // perform drag and drop
    await source.dragTo(target);
    // validate the drop action
    expect(await target.locator('text=Dropped!').isVisible()).toBeTruthy();          
});