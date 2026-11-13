import { type Locator, type Page } from '@playwright/test';

export class CookieBanner {
  readonly page: Page;
  readonly acceptButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptButton = page
      .getByRole('button', { name: /^(accept|allow all|got it|ok|agree|accept all cookies)$/i })
      .first();
  }

  async registerAutoDismiss(): Promise<void> {
    await this.page.addLocatorHandler(this.acceptButton, async (button) => {
      await button.click().catch(() => {});
    });
  }
}
