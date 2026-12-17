import { expect, test } from '@playwright/test';
import { GreenKartPage } from '../pages/greenkart.page';

test.beforeEach(async ({ page }) => {
  await new GreenKartPage(page).goto();
});

test('storefront loads with products and search', async ({ page }) => {
  const store = new GreenKartPage(page);

  await expect(page).toHaveTitle(/GreenKart/);
  await expect(store.searchbox).toBeVisible();
  await expect(store.product('Brocolli - 1 Kg')).toBeVisible();
});

test('search filters the product catalog', async ({ page }) => {
  const store = new GreenKartPage(page);

  await store.searchbox.fill('Carrot');

  await expect(store.product('Carrot - 1 Kg')).toBeVisible();
  await expect(store.product('Brocolli - 1 Kg')).toBeHidden();
});

test('clearing search restores the product catalog', async ({ page }) => {
  const store = new GreenKartPage(page);

  await store.searchbox.fill('Carrot');
  await store.searchbox.clear();

  await expect(store.product('Carrot - 1 Kg')).toBeVisible();
  await expect(store.product('Brocolli - 1 Kg')).toBeVisible();
});

test('product quantity can be increased', async ({ page }) => {
  const broccoli = new GreenKartPage(page).product('Brocolli - 1 Kg');

  await broccoli.getByRole('link', { name: '+' }).click();

  await expect(broccoli.getByRole('spinbutton')).toHaveValue('2');
});

test('product quantity can be decreased', async ({ page }) => {
  const broccoli = new GreenKartPage(page).product('Brocolli - 1 Kg');

  await broccoli.getByRole('link', { name: '+' }).click();
  await broccoli.getByRole('link', { name: '-' }).click();

  await expect(broccoli.getByRole('spinbutton')).toHaveValue('1');
});

test('adding a product updates the cart count', async ({ page }) => {
  const store = new GreenKartPage(page);
  const broccoli = store.product('Brocolli - 1 Kg');

  await broccoli.getByRole('button', { name: 'ADD TO CART' }).click();

  await expect(store.cartLink).toContainText('1');
  await expect(broccoli.getByRole('button', { name: /ADDED/ })).toBeVisible();
});

test('cart shows the selected product and its price', async ({ page }) => {
  const store = new GreenKartPage(page);
  const broccoli = store.product('Brocolli - 1 Kg');

  await broccoli.getByRole('button', { name: 'ADD TO CART' }).click();
  await store.cartLink.click();

  const cartRow = page.getByRole('listitem').filter({ hasText: 'Brocolli - 1 Kg' });
  await expect(cartRow).toBeVisible();
  await expect(cartRow).toContainText('₹ 120');
});

test('cart shows multiple selected products', async ({ page }) => {
  const store = new GreenKartPage(page);
  const broccoli = store.product('Brocolli - 1 Kg');
  const carrot = store.product('Carrot - 1 Kg');

  await broccoli.getByRole('button', { name: 'ADD TO CART' }).click();
  await carrot.getByRole('button', { name: 'ADD TO CART' }).click();

  await expect(store.cartLink).toContainText('2');
  await store.cartLink.click();

  await expect(page.getByRole('listitem').filter({ hasText: 'Brocolli - 1 Kg' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'Carrot - 1 Kg' })).toBeVisible();
});