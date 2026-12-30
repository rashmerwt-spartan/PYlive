import { test, expect} from '@playwright/test';

const pageUrl = 'https://sdetqa.vercel.app/autoplay.html';

test.describe('Handling dropdowns', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(pageUrl);
    await expect(page.getByText('AutoPlay')).toBeVisible();
  });
});

  test('single select dropdown', async({page}) => {
    const countrySelect = page.locator('#country');
    await expect(countrySelect).toBeVisible();

    //Default selection should be India
    await expect(countrySelect).toHaveValue('india');

    // 3 ways to select opinion
    //1.using label 
    //2.using attribute (if it is vailable in DOM)
    //3.using index 

    //selectoption () --> selects option from the dropdown

    //select by visible text/label -- mostly preferred 
    await countrySelect.selectOption({ label: 'USA'});
    await expect(countrySelect).toHaveValue('usa');

    //select by index -- starts with 0
    await countrySelect.selectOption([{ index: 3 }]);
    await expect(countrySelect).toHaveValue('germany');




  });
