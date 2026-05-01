import { test, expect } from '@playwright/test';

test('Discounted Mocha added to the Cart after promo rejecting', async ({
  page,
}) => {
  /*
  Test:
  1. Open the Coffee Cart menu page https://coffee-cart.app/
  2. Click on the "Cappuccino" cup
  3. Click on the "Espresso" cup
  4. Click on the "Americano" cup
  5. Assert the message 
    "It's your lucky day! Get an extra cup of Mocha for $4." is visible
  6. Click the button "Nah, I'll skip."
  7. Click one the "Cart" link
  8. Wait for the URL https://coffee-cart.app/cart 
  9. Assert the "Espresso" listitem is visible in the cart
  10. Assert the "(Discounted) Mocha" listitem is not visible in the cart
  11. Assert the "Cappuccino" listitem is visible in the cart
  12. Assert the "Americano" listitem is visible in the cart
   
  Tips:
  1. Use double-quotes for messages which contains apostrophe.
    Example: "Nah, I'll skip."
  2. Use filter({hasText: "ItemName"}) to find the required drink row. 
    Do not rely on the exact order of the drinks. 
  */

    await page.goto('https://coffee-cart.app/');
    await page.getByTestId('Cappuccino').click();
    await page.getByTestId('Espresso').click();
    await page.getByTestId('Americano').click();

    const promoMessage = page.getByText("It's your lucky day! Get an extra cup of Mocha for $4.")
    await expect(promoMessage).toBeVisible();
    await page.getByRole('button', {name: "Nah, I'll skip."}).click();
    await page.getByLabel('Cart').click();
    await page.waitForURL('https://coffee-cart.app/cart');

    const espressoCost = page.getByRole('listitem').filter({hasText: 'Espresso'});
    await expect(espressoCost).toBeVisible();
    await expect(espressoCost).toContainText('$10.00');

    const mochaDiscount = page.getByRole('listitem').filter({hasText: '(Discounted) Mocha'});
    await expect(mochaDiscount).not.toBeVisible();
    // await expect(mochaDiscount).toContainText('$4.00');

    const cappuccinoCost =page.getByRole('listitem').filter({hasText: 'Cappuccino'});
    await expect(cappuccinoCost).toBeVisible();
    await expect(cappuccinoCost).toContainText('$19.00');

    const americanoCost = page.getByRole('listitem').filter({hasText: 'Americano'});
    await expect(americanoCost).toBeVisible();
    await expect(americanoCost).toContainText('$7.00');
});
