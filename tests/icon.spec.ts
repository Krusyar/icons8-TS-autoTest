import { test } from '../fixtures/test';

test.describe('Icon Details', () => {
  test('clicking first available icon shows title and download button', async ({ iconsSearchPage, iconDetails }) => {
    await test.step('Open search results for "cat"', async () => {
      await iconsSearchPage.gotoSearchResults('cat');
    });

    await test.step('Click the first available icon in results', async () => {
      await iconsSearchPage.openFirstIcon();
    });

    await test.step('Verify icon title and Download button are visible', async () => {
      await iconDetails.expectLoaded();
    });
  });
});

