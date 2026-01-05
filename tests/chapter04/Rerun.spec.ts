import{test,expect}from'@playwright/test';

test("resurn the failed tests",async({page})=>{

    await page.goto('https://facebook.com');

});
test("test 2",async({page})=>{

    expect(1).toBe(1);  
});
test("test 3",async({page})=>{

    expect(1).toBe(2);  
}); 