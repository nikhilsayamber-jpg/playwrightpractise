import{test,expect}from'@playwright/test';

test('Handle dropdowns in Playwright',async({page})=>{

    await page.goto('https://www.facebook.com/');
    await page.locator('text=Create new account').click();
    // select dropdown by value
    await page.locator('#month').selectOption({value:'10'});

    // select dropdown by visible text
    await page.locator('#day').selectOption({label:'15'});

    // // validate the selected options
    // const monthValue=await page.locator('#month').inputValue();
    // const dayValue=await page.locator('#day').inputValue();    
    // expect(monthValue).toBe('10');
    // expect(dayValue).toBe('15');    

    // validate all options in dropdown
    const monthOptions=await page.locator('#month option').allTextContents();
    console.log(monthOptions);      
    expect(monthOptions).toEqual([
        'Jan',
        'Feb',  
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec'
    ]);




});