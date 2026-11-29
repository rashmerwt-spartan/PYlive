

import { test, expect } from '@playwright/test';

//hooks - beforeAll, afterAll, beforeEach, afterEach (these are the playwright annotations)
//open the page before every test
test.beforeEach(async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice.html');
})
//run after all the tests completed
test.afterEach(async({page})=>{
    await page.close();
})


/*
//locator filters - help you find a specific element when multiple elements have the same locator.
//For example, imagine an e-commerce website displaying 10 products. Every product has:
- A product name
- A price
- An Add to Cart button
How do you click the Add to Cart button for only the iPhone instead of clicking the wrong product?
This is where filtering locators are useful.   

//hasText → Does this container contain this text?
//has → Does this container contain this particular element?
*/

/* case1 - Verify "add to cart" for product 2
   case2 - Count items not having "Out of stock"
   case3 - Find items with "In Stock"
   case4 - Verify elements using data -testid
   case5 - Count all elements with test Ids 
   case6 - Find "say good bye" button for john
   case7 - Find "say hello" button for Mary
   case8 - Find "Subscribe" button using multiple conditions
   case9 - Find "details" button for done tasks
   case10 - Verify stock status counts
   */


   test('case1 - Verify "add to cart" for product 2',async({page})=> {


const product2 = page
    .getByRole('listitem')
    .filter({ hasText: 'Product 2' })
    .getByRole('button', { name: 'Add to cart' });

    //verify button visible
    await expect(product2).toBeVisible();
    //Click()
    await product2.click();

})

//when all elements are returned, we can filter them based on the text they contain. For example, if we want to count all the items that do not have the text "Out of stock", we can use the hasNot filter.

test('case2 - Count items not having "Out of stock"',async({page})=> {
   
    const inStockitems =
    page.locator(".card").nth(1) 
    .getByRole('listitem')
    .filter({ hasNotText:'Out of stock'});
//verify count of items not having "Out of stock"
    await expect(inStockitems).toHaveCount(3); 


})

test('case3 - Find items with "In Stock"',async({page})=> {
   
    const outOfStockitems = page.getByRole('listitem')
    .filter({ hasText:'Out of stock'});
//verify count of items not having "Out of stock"
    await expect(outOfStockitems).toHaveCount(2); 

})

test('case4 - Verify elements using data -testid',async({page})=> {

//locate elements using testid 
const apple = page.getByTestId('apple');
const orange = page.getByTestId('orange');
const banana = page.getByTestId('banana');

//verify elements are visible 
await expect(apple).toBeVisible();
await expect(orange).toBeVisible();
await expect(banana).toBeVisible();

//verify text content
await expect(apple).toContainText('apple');
await expect(orange).toContainText('orange');
await expect(banana).toContainText('banana');
    
})