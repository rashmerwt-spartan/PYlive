/*// common Css Selector patterns 

1. tag with id  - tag is optional 
tagid or #id

2. tag with class
tag.class or class

3. tag with attribute
tag[attribute='value']

4. tag with class and attribute
tag.class[attribute='value']

*/  

import {test,expect} from '@playwright/test';

test('css with id',async({page})=>{
     await page.goto('https://demowebshop.tricentis.com/');

//1. tag with id or id 
    //const searchbox_with_id = page.locator("input#small-searchterms")  
    const searchbox_with_id = page.locator("#small-searchterms")
    searchbox_with_id.fill("Health Book");
    await page.locator('[value="Search"]').click();
    await expect(page.locator("h2[class='product-title'] a")).toHaveText("Health Book");

})

test('css with class',async({page})=>{
     await page.goto('https://demowebshop.tricentis.com/');

//2. tag with class

    //const searchbox_with_id = page.locator("input#small-searchterms")  
    const searchbox_with_class = page.locator(".search-box-text")
    searchbox_with_class.fill("Health Book");
    await page.locator('[value="Search"]').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title'] a")).toHaveText("Health Book");
 
}) 

test('css with attribute',async({page})=>{
     await page.goto('https://demowebshop.tricentis.com/');

//3. tag with attribute
// single attribute : [name="q"]
//multiple attributes : //[name="q"] [value="Search store"]

     
    const searchbox_with_attribute = page.locator('[value="Search store"]')
    searchbox_with_attribute.fill("Health Book");
    await page.locator('[value="Search"]').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("h2[class='product-title'] a")).toHaveText("Health Book");
 
})  

test('css with class and attribute',async({page})=>{
     await page.goto('https://demowebshop.tricentis.com/');

//4. tag with class and attribute
// single attribute : [name="q"]
//multiple attributes : //[name="q"] [value="Search store"]

     
    const searchbox = page.locator('.search-box-text[name="q"]')
    searchbox.fill("Health Book");
    await page.locator('[value="Search"]').click();
    await expect(page.locator("h2[class='product-title'] a")).toHaveText("Health Book");
 
})  
