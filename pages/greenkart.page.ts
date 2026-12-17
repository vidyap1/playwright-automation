import type { Locator, Page } from '@playwright/test';

export class GreenKartPage {
  constructor(private readonly page: Page) {}

  get searchbox(): Locator {
    return this.page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
  }

  get cartLink(): Locator {
    return this.page.getByRole('link', { name: /Cart/ });
  }

  product(name: string): Locator {
    return this.page.getByRole('heading', { name }).locator('..');
  }

  async goto(): Promise<void> {
    await this.page.goto('/seleniumPractise/#/');
  }
}