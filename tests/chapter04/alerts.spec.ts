import{test,expect}from'@playwright/test';
import { beforeEach } from 'node:test';

test.beforeEach(async({page})=>{
    await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
})
test("popup alerts",async({page})=>{

    // await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");

        page.once("dialog",dialog=>{
            
            dialog.accept();
            console.log(`dialog message is :${dialog.message()}`);
            console.log(`dialog type is :${dialog.type()}`);

        })
        await page.getByText('See an example alert',{exact:true}).click();
});
test("popup dismiss",async({page})=>{

    page.on("dialog",dialog=>{
        dialog.dismiss();
        console.log(`dialog message is ${dialog.message()}`);
        console.log(`dialog type is :${dialog.type()}`);

    });

    await page.getByText("See a sample confirm",{exact:true}).click();
});
test("prompt alet",async({page})=>{

    page.once("dialog",async(dialog)=>{
        console.log(`dialog message is :${dialog.message()}`);
        console.log(`dialog type is :${dialog.type()}`);

        await dialog.accept("abcd");

    });

    await page.getByText("See a sample prompt",{exact:true}).click();
});