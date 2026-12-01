import {test,expect } from '@playwright/test';

const pageUrl = 'https://sdetqa.vercel.app/autoplay';

test.describe('Data Forms Validations', () => {

//continue to the next question from previous
test.beforeEach(async ({ page }) => {
    await page.goto(pageUrl);
    await expect(page.getByText('AutoPlay')).toBeVisible();

  });

test('6. Submit Validation', async ({ page }) => {
//button should be visible
   const submitbutton=page.getByRole('button',{name:'submit'}).first()//capture first submit button
//button should be visible
   await expect(submitbutton).toBeVisible();
//submit button click
   await submitbutton.click()
//button should be enabled
   await expect(submitbutton).toBeEnabled();

});

test('7a. Form Functional Validation', async ({ page }) => {

 //testcase1 : Leave all fields empty & click submit -> validation message should appear
 //doing empty form submission
  const nameField = page.getByLabel('Full name');
  const emailField = page.getByLabel('Email');
  const phoneField = page.getByLabel('Phone');
  const addressField = page.getByLabel('Address');
  const submitButton = page.getByRole('button', { name: 'Submit'}).first();
  const errorMessage = page.locator('#formErrors');

  await nameField.fill('');
  await emailField.fill('');
  await phoneField.fill('');
  await addressField.fill('');

  await submitButton.click();

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Please fix the following');

});
//testcase2 : Verify for email input field -> Enter invalid email format error should be shown
  test('7b.Invalid email format should show error',async ({ page }) => {
    const emailField = page.getByLabel('Email');
    const submitButton = page.getByRole('button', { name: 'Submit'}).first();
    const errorMessage = page.locator('#formErrors');

    await emailField.fill('rash.com.@');
    await submitButton.click();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Please enter a valid email address.');

  });

//testcase3 : Verify validation for input field fullname - maxlength 15 is allowed
  test('7c. Full name input should restrict more than 15 characters',async ({ page }) => {
     const nameField = page.getByLabel('Full name');
     await nameField.fill('RASHMIWERTYQWERTSDFGHJ');
     await expect(nameField).toHaveValue('RASHMIWERTYQWER');

    });
          
//testcase4 : enter alphabets in phone field (only numbers and special char allowed)
   test('7d. phone input should restrict alphabet characters',async ({ page }) => {
     const phoneField = page.getByLabel('phone');
     await phoneField.fill('1234qwerty78912');
     await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/);
    //delimiters used in js and other lang to define a regex



   });

});

    









