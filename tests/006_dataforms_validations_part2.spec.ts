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

//with Map
const allCheckboxes=allDays.map((day)=>{
    return page.getByLabel(day)
   })

    for(const checkbox of allCheckboxes){
       await checkbox.check()
       await expect(checkbox).toBeChecked()

    }

   /* 
   // without using map (preferloop)
    for(const day of allDays){
    const checkbox= page.getByLabel(day)
    await checkbox.check()
    await expect(checkbox).toBeChecked()
    } */

    
    
    //uncheck - sun tue wed
    for (const day of ['Sun', 'Tue', 'Wed']) {
        const checkbox = page.getByLabel(day)
        await checkbox.uncheck()
        await expect(checkbox).not.toBeChecked()
    }

//toggle all checkboxes if checked -> unchecked, if unchecked -> checked
    for(const day of allDays){
        const checkbox=page.getByLabel(day)
        if(await checkbox.isChecked()) {
            await checkbox.uncheck()
            await expect(checkbox).not.toBeChecked()
        }
        else {
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }
    }
//select checkboxes on basis using index (1,3,6) - only those indexes should be checked 

       const indexes=[1,3,6]
       for(const i of indexes){
           await allCheckboxes[i].check()
           await expect(allCheckboxes[i]).toBeChecked()


       } 

//select checkbox with label fri 
        const fridayCheckbox=page.getByLabel('Fri')
        await fridayCheckbox.check()
        await expect(fridayCheckbox).toBeChecked()


})

});

