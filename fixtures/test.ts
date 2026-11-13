import { test as base, expect } from '@playwright/test';
import { CookieBanner } from '../pages/CookieBanner';
import { IconsSearchPage } from '../pages/IconsSearchPage';
import { IconDetails } from '../pages/IconDetails';

type Icons8Fixtures = {
  cookieBanner: CookieBanner;
  iconsSearchPage: IconsSearchPage;
  iconDetails: IconDetails;
};

export const test = base.extend<Icons8Fixtures>({
  cookieBanner: [
    async ({ page }, use) => {
      const banner = new CookieBanner(page);
      await banner.registerAutoDismiss();
      await use(banner);
    },
    { auto: true },
  ],
  iconsSearchPage: async ({ page }, use) => {
    await use(new IconsSearchPage(page));
  },
  iconDetails: async ({ page }, use) => {
    await use(new IconDetails(page));
  },
});

export { expect };
