import{test,expect} from "@playwright/test";

test.describe("Visual Testing Example",()=>{
    test("should match the homepage snapshot",async({page})=>{
        await page.goto("https://facebook.com"); 
        await expect(page).toHaveScreenshot("homepage-snapshot.png");
        // locator for loginfield
        const loginField = page.locator("#email").fill("test@example.com");
        await expect(page).  toHaveScreenshot("homepage-snapshot.png");



    });
    test("should match the about page snapshot",async({page})=>{
        await page.goto("https://example.com/about"); 
        await expect(page).toHaveScreenshot("aboutpage-snapshot.png");
    });
}); 

