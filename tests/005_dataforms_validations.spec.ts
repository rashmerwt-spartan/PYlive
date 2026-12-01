import {test,expect } from '@playwright/test';

//creating a global variable so that we can access it in all the test cases
const pageUrl = 'https://sdetqa.vercel.app/autoplay';

test.describe('Data Forms Validations', () => {

//so creating a hook before each test case to load the page
test.beforeEach(async ({ page }) => {
    await page.goto(pageUrl);
    await expect(page.getByText('AutoPlay')).toBeVisible();

  });

//1. Page Load Validation - open the URL and check url is correct or not.
test('1. Page Load Validation', async ({ page }) => {
     await expect(page).toHaveURL("https://sdetqa.vercel.app/autoplay");
     await expect(page.getByText('AutoPlay')).toBeVisible();
    
})

//2. Input Fields Validation
test('2. Input Fields Validation', async ({ page }) => {
    const namefield = page.getByLabel('Full Name');
    const emailfield = page.getByLabel('Email');
    const phonefield = page.getByLabel('Phone');
    const addressField = page.getByLabel('Address');

//full name should be visible and enabled
    await expect(namefield).toBeVisible();
    await expect(namefield).toBeEnabled();

//verify max length of name field - 15 char
    await expect(namefield).toHaveAttribute('maxlength', '15');

//enter and verify full name 
    await namefield.fill("Rashmi rawat");
    await expect(namefield).toHaveValue("Rashmi rawat");

//email field should be visible and accept a value
    await expect(emailfield).toBeVisible();
    await emailfield.fill("tester@example.com");
    await expect(emailfield).toHaveValue("tester@example.com");

//phone field should be visible and value should match
    await expect(phonefield).toBeVisible();
    await phonefield.fill("+91 1234567898");
    await expect(phonefield).toHaveValue("+91 1234567898");

//address field should be visible and accept multi-line text
    await expect(addressField).toBeVisible();
    await addressField.fill("1109 main market\n New Delhi, India 110001");
    await expect(addressField).toHaveValue("1109 main market\n New Delhi, India 110001");
    
})
//3. Radio Button validation of options - Male, Female 
test('3. Radio Button Validation', async ({ page }) => {
    const maleRadio = page.getByLabel('Male',{exact:true});
    const femaleRadio = page.getByLabel('Female',{exact:true});
    
//locate both rado buttons
    await expect(maleRadio).toBeVisible();
    await expect(femaleRadio).toBeVisible();

//check the female radio button and verify.   
    await femaleRadio.check();

    await expect(femaleRadio).toBeChecked();
    await expect(maleRadio).not.toBeChecked();


   

 })


});
