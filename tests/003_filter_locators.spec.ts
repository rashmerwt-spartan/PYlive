import { test, expect } from '@playwright/test';
//hooks  
test.beforeEach(async({page})=>{
    await page.goto('https://sdetqa.vercel.app/filters_practice.html');
})

test.afterEach(async({page})=>{
    await page.close();
})
// continue with the test cases - testcase 5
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

   test('case5 - Count all elements with test Ids',async({page})=> {

//get all elements having data testid
const testIdElements = page.locator('[data-testid]');

const product2 = page
    .getByRole('listitem')
    .filter({ hasText: 'Product 2' })
    .getByRole('button', { name: 'Add to cart' });

    //verify button visible
    await expect(product2).toBeVisible();
    //Click()
    await product2.click();

})
