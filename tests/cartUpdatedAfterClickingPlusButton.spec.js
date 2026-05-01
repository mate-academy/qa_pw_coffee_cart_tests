import { test, expect } from '@playwright/test';

test('Cart updated after clicking plus for drinks', async ({ page }) => {
  /*
  Test:
  1. Open the Coffee Cart menu page https://coffee-cart.app/
  2. Click on the "Cappuccino" cup
  3. Click on the "Espresso" cup
  4. Click one the "Cart" link
  5. Wait for the URL https://coffee-cart.app/cart 
  6. Assert Total Cost for Espresso is '$10.00'
  7. Click + for Espresso
  8. Assert that Total Cost for Espresso is '$20.00'
  9. Assert Total Cost for Cappuccino is '$19.00'
  10. Click + for Cappucino
  11. Assert Total Cost for Cappuccino is '$38.00'
  12. Assert the Total cost of the Cart is $58.00

  Tip: 
  1. Use filter({hasText: "ItemName"}) to find the required drink row. 
    Do not rely on the exact order of the drinks. 
   */

  await page.goto('https://coffee-cart.app/');
  await page.getByTestId('Cappuccino').click();
  await page.getByTestId('Espresso').click();
  await page.getByLabel('Cart').click();
  await page.waitForURL('https://coffee-cart.app/cart');

  const espressoItem = page.getByRole('listitem').filter({ hasText: 'Espresso' });
  await expect(espressoItem).toBeVisible();

  // Assert Total Cost for Espresso is '$10.00'
  await expect(espressoItem).toContainText('$10.00');

  // Click + for Espresso
  await espressoItem.getByRole('button', { name: 'Add one Espresso' }).click();

  // Assert that Total Cost for Espresso is '$20.00'
  await expect(espressoItem).toContainText('$20.00');

  // Assert Total Cost for Cappuccino is '$19.00'
  const cappuccinoItem = page.getByRole('listitem').filter({ hasText: 'Cappuccino' });
  await expect(cappuccinoItem).toBeVisible();
  await expect(cappuccinoItem).toContainText('$19.00');

  // Click + for Cappuccino
  await cappuccinoItem.getByRole('button', { name: 'Add one Cappuccino' }).click();

  // Assert Total Cost for Cappuccino is '$38.00'
  await expect(cappuccinoItem).toContainText('$38.00');

});
