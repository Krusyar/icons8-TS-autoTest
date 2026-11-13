import { expect, type Locator, type Page } from '@playwright/test';

export class IconsSearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly heading: Locator;
  readonly emptyHeading: Locator;
  readonly requestIconButton: Locator;
  readonly iconCards: Locator;
  readonly autocompleteListbox: Locator;
  readonly filtersNavItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('combobox', { name: /search/i }).first();
    this.heading = page.getByRole('heading', { level: 1 });
    this.emptyHeading = page.getByRole('heading', { level: 2, name: /no icons found/i });
    this.requestIconButton = page.getByRole('link', { name: /request icon/i }).first();
    this.iconCards = page.locator('[data-test="grid-icon"]');
    this.autocompleteListbox = page.getByRole('listbox').first();
    this.filtersNavItem = page.getByRole('complementary').getByText('Filters', { exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/icons', { waitUntil: 'load' });
    await expect(this.searchInput).toBeVisible();
  }

  async gotoSearchResults(query: string): Promise<void> {
    await this.page.goto(`/icons/set/${encodeURIComponent(query)}`, {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.searchInput).toBeVisible();
  }

  async search(query: string): Promise<void> {
    await expect(async () => {
      await this.searchInput.click();
      await this.searchInput.fill('');
      await this.searchInput.pressSequentially(query, { delay: 30 });
      await expect(this.searchInput).toHaveValue(query, { timeout: 2000 });
      await this.searchInput.press('Enter');
      await expect(this.page).toHaveURL(/\/icons\/set\//i, { timeout: 4000 });
    }).toPass({ timeout: 20_000 });
  }

  async typeForAutocomplete(prefix: string): Promise<void> {
    await expect(async () => {
      await this.searchInput.click();
      await this.searchInput.fill('');
      await this.searchInput.pressSequentially(prefix, { delay: 40 });
      await expect(this.searchInput).toHaveValue(prefix, { timeout: 2000 });
      await expect(this.autocompleteListbox).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 15_000 });
  }

  async openFirstIcon(): Promise<void> {
    const firstIcon = this.iconCards.first();
    await expect(firstIcon).toBeVisible();
    await firstIcon.click();
  }

  async applyFilter(name: string): Promise<void> {
    const filterButton = this.page
      .getByRole('complementary')
      .getByRole('button', { name: new RegExp(`(?:^|\\s)${name}$`, 'i') })
      .first();

    const box = await filterButton.boundingBox().catch(() => null);
    if (!box || box.x < 0) {
      await this.filtersNavItem.click();
    }
    await expect(filterButton).toBeVisible();
    await filterButton.click();
  }
}
