import {test,expect } from '@playwright/test';

//creating a global variable so that we can access it in all the test cases
const pageUrl = 'https://sdetqa.vercel.app/autoplay';

test.describe('Data Forms Validations', () => {

//continue to the next question from previous
test.beforeEach(async ({ page }) => {
    await page.goto(pageUrl);
    await expect(page.getByText('AutoPlay')).toBeVisible();

  });

 //5. continue - checkbox validation
test('5. Checkbox Validation', async ({ page }) => {
 //select all checkboxes (mon...sun)    
const allDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const allCheckboxes=allDays.map((day)=>{
    return page.getByLabel(day)
})

    for(const checkbox of allCheckboxes){
       await checkbox.check()
       await expect(checkbox).toBeChecked()

    }
    
}) 
});

