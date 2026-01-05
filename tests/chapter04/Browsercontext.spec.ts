import {test,expect} from "@playwright/test";

test("Browser context ",async({page,browser})=>{

    await page.goto('https://jqueryui.com/droppable/');

    // switch to the frame
    const frame=page.frameLocator('.demo-frame');
    const source=frame.locator('#draggable');
    const target=frame.locator('#droppable');   
    // perform drag and drop
    await source.dragTo(target);
    // validate the drop action
    expect(await target.locator('text=Dropped!').isVisible()).toBeTruthy();   
    
    

    const context = await browser.newContext();
    const page2 = await context.newPage();

    await page2.goto('https://jqueryui.com/droppable/');

    // switch to the frame
    const frame1=page2.frameLocator('.demo-frame');
    const source1=frame1.locator('#draggable');
    const target1=frame1.locator('#droppable');   
    // perform drag and drop
    await source1.dragTo(target1);
    // validate the drop action
    expect(await target1.locator('text=Dropped!').isVisible()).toBeTruthy()

    const page3 = await context.newPage();

     await page3.goto('https://jqueryui.com/droppable/');

    // switch to the frame
    const frame2=page3.frameLocator('.demo-frame');
    const source2=frame2.locator('#draggable');
    const target2=frame2.locator('#droppable');   
    // perform drag and drop
    await source2.dragTo(target2);
    // validate the drop action
    expect(await target2.locator('text=Dropped!').isVisible()).toBeTruthy()

});