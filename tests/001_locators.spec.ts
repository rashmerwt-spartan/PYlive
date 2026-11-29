import { test, expect } from '@playwright/test';

test('playwright locators', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app?pw-locators-demo-app.html');


//page.getByRole() to locate by explicit and implicit accessibility attributes.

    const pageHeading = page.getByRole('heading', { name: 'Playwright Practice Hub' });
    await expect(pageHeading).toBeVisible();

//page.getByText() to locate by text content. only use using text locators to find non interactive elements like div, span, p, etc. For interactive elements like button, a, input, etc. use role locators.

     const pageTab =page.getByText('🎯 Role locators');
     await expect(pageTab).toBeVisible();

//page.getbylabel to locate orm controls usually have dedicated labels that could be conveniently used to interact with the form. it is moslty used for forms
    const feedbackInput = page.getByLabel('Your feedback (getByLabel)');
    await feedbackInput.fill('This is a feedback from playwright locators test');

//page.getbyplaceholder to locate input elements by their placeholder text.
        const emailInput = page.getByPlaceholder('e.g., Write Playwright tests');
        await emailInput.fill(' this is a email from playwright locators test');

//You can locate an image based on the text alternative using page.getByAltText().
await expect(page.getByAltText('Playwright automation logo')).toBeVisible();

//getbytitle to locate elements by their title attribute.
await expect(page.getByTitle('This text is inside a title attribute demo')).toHaveText('⭐ Hover over this star to see title attribute');

//remember - Test IDs are designed for automation stability, whereas role and text locators help test the application from the user's perspective.
//getbytestid to locate elements by their data-testid attribute.
//if developer changed the test id, the test will break so we can put it in a config file and use it in the test so that if developer changes the test id, we can change it in the config file and the test will not break.

await page.getByTestId('add-task-button').click();

//getbyrole use with interactive elements like button, a, input, etc.

     const signInButton = page.getByRole('button', { name: 'Sign in to dashboard' });
     await expect(signInButton).toBeVisible();
     await signInButton.click();
});
