import{test,expect}from'@playwright/test';

test("Iterating matching elements in playwright",async({page})=>{

    await page.goto("https://github.com/BakkappaN ")

    const elements= await page.$$('[class="repo"]');

    for (const element of elements) {

        const reponame=await element.textContent();
        console.log(`Repository name is :${reponame}`);
        
    }
});