import { test, expect } from '@playwright/test';

test('playwright locators', async ({ page }) => {
    await page.goto('https://sdetqa.vercel.app?pw-locators-demo-app.html');

    const pageHeading = page.getByRole('heading', { name: 'Playwright Practice Hub' });
    await expect(pageHeading).toBeVisible();

    const signInButton = page.getByRole('button', { name: 'Sign in to dashboard' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();
});
