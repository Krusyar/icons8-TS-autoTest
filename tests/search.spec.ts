import { test, expect } from '../fixtures/test';

test.describe('Icons8 Search', () => {
  test('search for "cat" displays results, H1, and /cat in URL', async ({ iconsSearchPage, page }) => {
    await test.step('Open /icons page', async () => {
      await iconsSearchPage.goto();
    });

    await test.step('Search for "cat"', async () => {
      await iconsSearchPage.search('cat');
    });

    await test.step('Verify URL, H1 heading, and visible icon results', async () => {
      await expect(page).toHaveURL(/\/icons\/set\/cat/i);
      await expect(iconsSearchPage.heading).toContainText(/cat/i);
      await expect(iconsSearchPage.iconCards.first()).toBeVisible();
    });
  });

  test('nonsense query shows empty state with Request icon action', async ({ iconsSearchPage, page }) => {
    await test.step('Open /icons page and search for a nonsense query', async () => {
      await iconsSearchPage.goto();
      await iconsSearchPage.search('qwzxjkvbn');
    });

    await test.step('Verify empty state message and Request icon CTA', async () => {
      await expect(page).toHaveURL(/\/icons\/set\/qwzxjkvbn/i);
      await expect(iconsSearchPage.emptyHeading).toBeVisible();
      await expect(iconsSearchPage.requestIconButton).toBeVisible();
    });
  });

  // Custom scenario (per Part B specification): Autocomplete suggestion selection.
  // Why it matters: Most users select suggestions from the dropdown rather than typing full queries;
  // broken suggestion navigation directly drops search conversion.
  test('selecting "cat" from autocomplete suggestions navigates to results', async ({ iconsSearchPage, page }) => {
    await test.step('Open /icons and type prefix "ca" to trigger autocomplete', async () => {
      await iconsSearchPage.goto();
      await iconsSearchPage.typeForAutocomplete('ca');
    });

    await test.step('Click "cat" suggestion and verify results page', async () => {
      const catOption = iconsSearchPage.autocompleteListbox.getByText('cat', { exact: true }).first();
      await expect(catOption).toBeVisible();
      await catOption.click();
      await expect(page).toHaveURL(/\/icons\/set\/cat/i);
      await expect(iconsSearchPage.heading).toContainText(/cat/i);
      await expect(iconsSearchPage.iconCards.first()).toBeVisible();
    });
  });
});

