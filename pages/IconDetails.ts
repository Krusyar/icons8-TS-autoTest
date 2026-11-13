import { expect, type Locator, type Page } from '@playwright/test';

export class IconDetails {
  readonly page: Page;
  readonly title: Locator;
  readonly downloadButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="i8-link"][href*="/icon/"]').first();
    this.downloadButton = page.getByRole('button', { name: /download/i }).first();
    this.closeButton = page.locator('[data-test="app-sidebar-close"]').first();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.closeButton).toBeVisible();
    await expect(this.title).toBeVisible();
    await expect(this.title).not.toBeEmpty();
    await expect(this.downloadButton).toBeVisible();
  }
}
