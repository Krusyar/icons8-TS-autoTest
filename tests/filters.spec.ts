import { test, expect } from '../fixtures/test';

test.describe('Icons8 Filters', () => {
  test('applying "Line" style filter updates URL and keeps results non-empty', async ({ iconsSearchPage, page }) => {
    await test.step('Open search results for "cat"', async () => {
      await iconsSearchPage.gotoSearchResults('cat');
    });

    await test.step('Select "Line" filter in the left panel', async () => {
      await iconsSearchPage.applyFilter('Line');
    });

    await test.step('Verify URL reflects the filter and results are non-empty', async () => {
      await expect(page).toHaveURL(/cat--technique-line/i);
      await expect(iconsSearchPage.iconCards.first()).toBeVisible();
    });
  });
});

