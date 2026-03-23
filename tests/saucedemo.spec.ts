import {test, expect} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('Doit pouvoir se connecter et ajouter un article au panier', async ({page}) => {

    const loginPage =  new LoginPage(page);

    await page.goto('https://www.saucedemo.com/');

    await loginPage.seConnecter("standard_user", "secret_sauce");
    //await page.locator('[data-test="username"]').fill("standard_user");

    //await page.locator('[data-test="password"]').fill("secret_sauce");

    //await page.locator('[data-test="login-button"]').click(); 

    await expect(page.getByText('Products')).toBeVisible();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    //Pour le texte visible on peut utiliser await page.getByRole("button", { name: "Add to cart" }).click();
    await page.locator('.shopping_cart_link').click();

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});