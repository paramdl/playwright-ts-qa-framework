import { test, expect } from '../../src/fixtures/test';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('shows the same price as the product list @regression', async ({ inventoryPage, cartPage }) => {
    const listPrice = await inventoryPage.priceOf(BACKPACK);
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await expect(cartPage.price(BACKPACK)).toHaveText(`$${listPrice.toFixed(2)}`);
  });

  test('removing one item keeps the other @smoke', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(BACKPACK, BIKE_LIGHT);
    await inventoryPage.openCart();
    await cartPage.remove(BACKPACK);
    await expect(cartPage.itemNames).toHaveText([BIKE_LIGHT]);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('keeps its items after a page reload @regression', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK]);
    await page.reload();
    await expect(cartPage.itemNames).toHaveText([BACKPACK]);
  });

  test('continue shopping returns to the products and keeps the cart @regression', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await cartPage.continueShopping.click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
