import{test,expect}from "@playwright/test";
import testData from "../../test-data/qa/test-daṭa.json";

type TestData={
    TestDataSet1: {
        skill1: string,
        skill2: string
    
   },
    TestDataSet2: {
        skill1: string,
        skill2: string

    }

}
const TypeTestData=testData as TestData;
for (const datasetname in TypeTestData) {

    const skill =TypeTestData[datasetname as keyof TestData]; 


    test(`DDT using JSON file - ${datasetname}`,async ({page})=>{
        await page.goto("https://google.com");

        await page.getByLabel('search',{exact: true}).fill(skill.skill1);
        await page.getByLabel('search',{exact: true}).press('Enter');
        
    })
    
}