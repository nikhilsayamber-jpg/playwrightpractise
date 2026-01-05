import{test,expect}from'@playwright/test';  
test('Take a screenshot of the element',async({page})=>{  
  await page.goto('https://www.youtube.com/@testerstalk'); 

  //   screenshot of the element
  await page.locator('#page-header-container').screenshot({path:'C:\\playwright\\practice\\playwright-tests\\Screenshots\\element-screenshot.png'});

//   screenshot of the page
    await page.screenshot({path:'C:\\playwright\\practice\\playwright-tests\\Screenshots\\page-screenshot.png'});

//  screenshot of the full page
    await page.screenshot({path:'C:\\playwright\\practice\\playwright-tests\\Screenshots\\fullpage-screenshot.png',fullPage:true});
});